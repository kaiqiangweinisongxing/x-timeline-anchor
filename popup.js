// Popup脚本 - 管理锚点列表

let allAnchors = [];
let filteredAnchors = [];
let currentSort = 'createTime-desc';
let importData = null;

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
  await loadAnchors();
  await loadSettings();
  initEventListeners();
});

// 加载锚点数据
async function loadAnchors() {
  allAnchors = await AnchorStorage.getAllAnchors();
  filteredAnchors = [...allAnchors];
  applySorting();
  renderAnchors();
}

// 加载设置
async function loadSettings() {
  const result = await chrome.storage.local.get('scrollConfig');
  if (result.scrollConfig) {
    // 使用新的配置结构，如果是旧配置则重置为默认值
    document.getElementById('scroll-distance').value = result.scrollConfig.scrollDistance || 2000;
    document.getElementById('scroll-delay').value = result.scrollConfig.scrollDelay || 50;
    document.getElementById('scroll-timeout').value = (result.scrollConfig.timeout || 0) / 1000;
    document.getElementById('scroll-max').value = result.scrollConfig.maxScrolls || 0;
  }
}

// 保存设置
async function saveSettings() {
  const config = {
    scrollDistance: parseInt(document.getElementById('scroll-distance').value) || 2000,
    scrollDelay: parseInt(document.getElementById('scroll-delay').value) || 50,
    timeout: parseInt(document.getElementById('scroll-timeout').value) * 1000,
    maxScrolls: parseInt(document.getElementById('scroll-max').value)
  };

  await chrome.storage.local.set({ scrollConfig: config });

  // 通知content script更新配置
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab && (tab.url.includes('x.com') || tab.url.includes('twitter.com'))) {
    chrome.tabs.sendMessage(tab.id, { action: 'updateConfig', config });
  }

  showToast('设置已保存');
  hideDialog('settings-dialog');
}

// 初始化事件监听
function initEventListeners() {
  // 搜索
  document.getElementById('search-input').addEventListener('input', handleSearch);
  document.getElementById('clear-search').addEventListener('click', clearSearch);

  // 排序
  document.getElementById('sort-select').addEventListener('change', (e) => {
    currentSort = e.target.value;
    applySorting();
    renderAnchors();
  });

  // 导入/导出
  document.getElementById('import-btn').addEventListener('click', handleImportClick);
  document.getElementById('export-btn').addEventListener('click', handleExport);
  document.getElementById('import-file-input').addEventListener('change', handleFileSelect);

  // 设置
  document.getElementById('settings-btn').addEventListener('click', () => showDialog('settings-dialog'));
  document.getElementById('close-settings').addEventListener('click', () => hideDialog('settings-dialog'));
  document.getElementById('save-settings').addEventListener('click', saveSettings);

  // 编辑对话框
  document.getElementById('close-edit').addEventListener('click', () => hideDialog('edit-dialog'));
  document.getElementById('cancel-edit').addEventListener('click', () => hideDialog('edit-dialog'));
  document.getElementById('save-edit').addEventListener('click', handleSaveEdit);

  // 导入确认对话框
  document.getElementById('close-import').addEventListener('click', () => hideDialog('import-dialog'));
  document.getElementById('cancel-import').addEventListener('click', () => {
    hideDialog('import-dialog');
    importData = null;
  });
  document.getElementById('confirm-import').addEventListener('click', handleConfirmImport);
}

// 渲染锚点列表
function renderAnchors() {
  const listContainer = document.getElementById('anchor-list');
  const emptyState = document.getElementById('empty-state');

  if (filteredAnchors.length === 0) {
    listContainer.innerHTML = '';
    emptyState.style.display = 'flex';
    return;
  }

  emptyState.style.display = 'none';
  listContainer.innerHTML = filteredAnchors.map((anchor, index) => createAnchorItem(anchor, index + 1)).join('');

  // 添加事件监听
  listContainer.querySelectorAll('.anchor-item').forEach(item => {
    const anchorId = item.dataset.id;
    const anchor = allAnchors.find(a => a.id === anchorId);

    // 定位按钮
    item.querySelector('.locate-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      locateToAnchor(anchor);
    });

    // 导航按钮
    item.querySelector('.navigate-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      navigateToAnchor(anchor);
    });

    // 编辑按钮
    item.querySelector('.edit-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      showEditDialog(anchor);
    });

    // 删除按钮
    item.querySelector('.delete-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      handleDelete(anchor);
    });
  });
}

// 创建锚点项HTML
function createAnchorItem(anchor, index) {
  const postTime = formatDate(anchor.postTime);
  const createTime = formatDate(anchor.createTime);

  return `
    <div class="anchor-item" data-id="${anchor.id}" title="${anchor.postUrl}">
      <span class="anchor-index">${index}</span>
      <span class="anchor-name" title="${anchor.anchorName}">${anchor.anchorName}</span>
      <span class="list-tag">${anchor.listName}</span>
      <span class="anchor-time">${postTime}</span>
      <span class="anchor-time">${createTime}</span>
      <div class="anchor-actions">
        <button class="action-btn locate-btn" title="定位">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
        </button>
        <button class="action-btn navigate-btn" title="导航">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
          </svg>
        </button>
        <button class="action-btn edit-btn" title="编辑">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
          </svg>
        </button>
        <button class="action-btn delete-btn" title="删除">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
          </svg>
        </button>
      </div>
    </div>
  `;
}

// 格式化日期
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;

  // 小于1分钟
  if (diff < 60000) {
    return '刚刚';
  }

  // 小于1小时
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000);
    return `${minutes}分钟前`;
  }

  // 小于1天
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000);
    return `${hours}小时前`;
  }

  // 小于7天
  if (diff < 604800000) {
    const days = Math.floor(diff / 86400000);
    return `${days}天前`;
  }

  // 显示完整日期
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');

  if (date.getFullYear() === now.getFullYear()) {
    return `${month}-${day} ${hour}:${minute}`;
  }

  return `${year}-${month}-${day} ${hour}:${minute}`;
}

// 处理搜索
function handleSearch(e) {
  const keyword = e.target.value.trim();
  const clearBtn = document.getElementById('clear-search');

  if (keyword) {
    clearBtn.style.display = 'block';
    filteredAnchors = allAnchors.filter(anchor =>
      anchor.anchorName.toLowerCase().includes(keyword.toLowerCase()) ||
      anchor.listName.toLowerCase().includes(keyword.toLowerCase()) ||
      anchor.postUrl.toLowerCase().includes(keyword.toLowerCase())
    );
  } else {
    clearBtn.style.display = 'none';
    filteredAnchors = [...allAnchors];
  }

  applySorting();
  renderAnchors();
}

// 清除搜索
function clearSearch() {
  document.getElementById('search-input').value = '';
  document.getElementById('clear-search').style.display = 'none';
  filteredAnchors = [...allAnchors];
  applySorting();
  renderAnchors();
}

// 应用排序
function applySorting() {
  const [field, order] = currentSort.split('-');

  filteredAnchors.sort((a, b) => {
    let valueA = a[field];
    let valueB = b[field];

    // 处理日期字段
    if (field === 'createTime' || field === 'postTime') {
      valueA = new Date(valueA).getTime();
      valueB = new Date(valueB).getTime();
    }

    // 处理字符串字段
    if (typeof valueA === 'string') {
      valueA = valueA.toLowerCase();
      valueB = valueB.toLowerCase();
    }

    if (order === 'asc') {
      return valueA > valueB ? 1 : -1;
    } else {
      return valueA < valueB ? 1 : -1;
    }
  });
}

// 定位到锚点（自动滚动）
async function locateToAnchor(anchor) {
  try {
    // 获取当前活动标签页
    const [currentTab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!currentTab) {
      showToast('无法获取当前标签页');
      return;
    }

    const targetUrl = 'https://x.com/home';
    const isAlreadyOnTargetPage = currentTab.url === targetUrl || currentTab.url === 'https://twitter.com/home';

    console.log('当前标签页 URL:', currentTab.url);
    console.log('是否已在目标页面:', isAlreadyOnTargetPage);

    // 等待并检查 content script 是否就绪
    const waitForContentScript = async (tabId) => {
      let attempts = 0;
      const maxAttempts = 10;

      while (attempts < maxAttempts) {
        try {
          console.log(`尝试 ping content script (${attempts + 1}/${maxAttempts})`);
          const response = await chrome.tabs.sendMessage(tabId, {
            action: 'ping'
          });

          if (response?.ready) {
            console.log('Content script 已就绪，发送定位消息');
            // Content script 已准备好，发送真正的消息
            await chrome.tabs.sendMessage(tabId, {
              action: 'scrollToAnchor',
              postPath: anchor.postPath,
              listName: anchor.listName
            });
            showToast('开始自动定位...');
            return;
          }
        } catch (error) {
          console.log(`尝试 ${attempts + 1} 失败:`, error.message);
          // Content script 还未准备好
        }

        attempts++;
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      console.error('等待 content script 超时');
      showToast('页面加载超时，请手动刷新');
    };

    if (isAlreadyOnTargetPage) {
      // 已经在目标页面，直接开始 ping 检查
      console.log('已在目标页面，直接开始定位');
      setTimeout(() => waitForContentScript(currentTab.id), 500);
    } else {
      // 需要导航到目标页面
      console.log('导航到目标页面:', targetUrl);
      await chrome.tabs.update(currentTab.id, { url: targetUrl });

      // 等待页面加载
      chrome.tabs.onUpdated.addListener(function listener(tabId, info) {
        if (tabId === currentTab.id && info.status === 'complete') {
          chrome.tabs.onUpdated.removeListener(listener);
          console.log('页面加载完成，开始检查 content script');
          setTimeout(() => waitForContentScript(currentTab.id), 1000);
        }
      });
    }
  } catch (error) {
    console.error('定位失败:', error);
    showToast('定位失败，请稍后重试');
  }
}

// 导航到锚点（直接打开）
async function navigateToAnchor(anchor) {
  try {
    // 直接打开帖子的完整URL
    await chrome.tabs.create({ url: anchor.postUrl });
  } catch (error) {
    console.error('导航失败:', error);
    showToast('导航失败，请稍后重试');
  }
}

// 显示编辑对话框
function showEditDialog(anchor) {
  document.getElementById('edit-anchor-name').value = anchor.anchorName;
  document.getElementById('edit-list-name').value = anchor.listName;
  document.getElementById('edit-anchor-id').value = anchor.id;
  showDialog('edit-dialog');
}

// 保存编辑
async function handleSaveEdit() {
  const id = document.getElementById('edit-anchor-id').value;
  const anchorName = document.getElementById('edit-anchor-name').value.trim();
  const listName = document.getElementById('edit-list-name').value.trim();

  if (!anchorName || !listName) {
    showToast('名称不能为空');
    return;
  }

  await AnchorStorage.updateAnchor(id, { anchorName, listName });
  showToast('保存成功');
  hideDialog('edit-dialog');
  await loadAnchors();
}

// 删除锚点
async function handleDelete(anchor) {
  if (confirm(`确定要删除锚点 "${anchor.anchorName}" 吗？`)) {
    await AnchorStorage.deleteAnchor(anchor.id);
    showToast('已删除');
    await loadAnchors();
  }
}

// 导出
async function handleExport() {
  try {
    const jsonString = await AnchorStorage.exportAnchors();
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `x-timeline-anchor-${new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 19).replace('T', ' ')
}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('导出成功');
  } catch (error) {
    console.error('导出失败:', error);
    showToast('导出失败');
  }
}

// 点击导入按钮
function handleImportClick() {
  document.getElementById('import-file-input').click();
}

// 处理文件选择
async function handleFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;

  try {
    const text = await file.text();
    importData = JSON.parse(text);

    if (!Array.isArray(importData)) {
      showToast('文件格式错误');
      return;
    }

    // 显示确认对话框
    const existingCount = allAnchors.length;
    const importCount = importData.length;

    document.getElementById('existing-count').textContent = existingCount;
    document.getElementById('import-count').textContent = importCount;

    showDialog('import-dialog');
  } catch (error) {
    console.error('读取文件失败:', error);
    showToast('文件读取失败');
  }

  // 清空文件选择
  e.target.value = '';
}

// 确认导入
async function handleConfirmImport() {
  const mode = document.querySelector('input[name="import-mode"]:checked').value;
  const overwrite = mode === 'overwrite';

  try {
    await AnchorStorage.importAnchors(JSON.stringify(importData), overwrite);
    showToast('导入成功');
    hideDialog('import-dialog');
    importData = null;
    await loadAnchors();
  } catch (error) {
    console.error('导入失败:', error);
    showToast('导入失败');
  }
}

// 显示对话框
function showDialog(dialogId) {
  document.getElementById(dialogId).style.display = 'flex';
}

// 隐藏对话框
function hideDialog(dialogId) {
  document.getElementById(dialogId).style.display = 'none';
}

// 显示提示
function showToast(message) {
  // 简单的提示实现
  const existingToast = document.querySelector('.popup-toast');
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'popup-toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2000);
}
