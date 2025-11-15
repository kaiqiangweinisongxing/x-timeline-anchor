// 内容脚本 - 在X.com页面上添加锚点功能

// 船锚图标SVG（灰色和蓝色）
const ANCHOR_ICON_GRAY = `
<svg viewBox="0 0 90 90" width="18.75" height="18.75" style="color: rgb(113, 118, 123);">
  <path fill="currentColor" d="M0 0 C2.60224857 2.17862671 3.49450535 3.18630013 4.6875 6.25 C4.95788387 9.39884549 4.63529505 12.23428847 3.6875 15.25 C1.86687911 17.40164287 0.04484044 18.62932845 -2.3125 20.25 C-2.6425 20.91 -2.9725 21.57 -3.3125 22.25 C1.9675 22.25 7.2475 22.25 12.6875 22.25 C12.6875 24.23 12.6875 26.21 12.6875 28.25 C7.4075 28.25 2.1275 28.25 -3.3125 28.25 C-3.3125 38.48 -3.3125 48.71 -3.3125 59.25 C7.12147225 56.45841958 7.12147225 56.45841958 13.6875 50.25 C12.6975 49.92 11.7075 49.59 10.6875 49.25 C12.09030696 46.44438607 13.7384005 46.24319493 16.625 45.125 C17.52089844 44.77179688 18.41679688 44.41859375 19.33984375 44.0546875 C21.6875 43.25 21.6875 43.25 23.6875 43.25 C23.3575 47.87 23.0275 52.49 22.6875 57.25 C21.0375 56.92 19.3875 56.59 17.6875 56.25 C16.05034204 57.45280993 14.41663034 58.66087034 12.80859375 59.90234375 C4.50501972 65.17809521 -6.85328866 65.17657506 -16.3125 64.25 C-21.61077715 62.99767995 -25.93300692 61.35959226 -30.1875 57.9375 C-32.23055062 55.91730072 -32.23055062 55.91730072 -35.125 56.5 C-35.846875 56.7475 -36.56875 56.995 -37.3125 57.25 C-38.8581757 52.61297289 -38.36985628 48.12528349 -38.3125 43.25 C-34.6825 44.57 -31.0525 45.89 -27.3125 47.25 C-27.3125 48.24 -27.3125 49.23 -27.3125 50.25 C-26.38077179 52.85190058 -25.71759009 53.99479324 -23.359375 55.48046875 C-22.22242188 55.95419922 -22.22242188 55.95419922 -21.0625 56.4375 C-20.31484375 56.76105469 -19.5671875 57.08460937 -18.796875 57.41796875 C-15.7819104 58.50016223 -15.7819104 58.50016223 -10.3125 59.25 C-10.3125 49.02 -10.3125 38.79 -10.3125 28.25 C-15.5925 28.25 -20.8725 28.25 -26.3125 28.25 C-26.3125 26.27 -26.3125 24.29 -26.3125 22.25 C-21.0325 22.25 -15.7525 22.25 -10.3125 22.25 C-11.9625 20.6 -13.6125 18.95 -15.3125 17.25 C-18.1088658 13.48937013 -18.98129436 10.9315605 -18.3125 6.25 C-16.67814595 3.21477105 -15.256947 0.96647703 -12.5 -1.125 C-7.73869727 -2.48537221 -4.38912283 -2.31878187 0 0 Z" transform="translate(41.3125,12.75)"/>
  <path fill="currentColor" d="M0 0 C3.5625 0.3125 3.5625 0.3125 5.5 1.4375 C7.09240283 4.24762264 7.01569325 6.14014724 6.5625 9.3125 C4.58363939 12.09756308 3.40317767 13.12334752 0.0625 13.875 C-2.4375 13.3125 -2.4375 13.3125 -4.8125 11.1875 C-6.4375 8.3125 -6.4375 8.3125 -6.3125 5.125 C-5.03605468 1.02214003 -4.32440699 0.39312791 0 0 Z" transform="translate(34.4375,15.6875)"/>
</svg>
`;

const ANCHOR_ICON_BLUE = `
<svg viewBox="0 0 90 90" width="18.75" height="18.75" style="color: rgb(29, 155, 240);">
  <path fill="currentColor" d="M0 0 C2.60224857 2.17862671 3.49450535 3.18630013 4.6875 6.25 C4.95788387 9.39884549 4.63529505 12.23428847 3.6875 15.25 C1.86687911 17.40164287 0.04484044 18.62932845 -2.3125 20.25 C-2.6425 20.91 -2.9725 21.57 -3.3125 22.25 C1.9675 22.25 7.2475 22.25 12.6875 22.25 C12.6875 24.23 12.6875 26.21 12.6875 28.25 C7.4075 28.25 2.1275 28.25 -3.3125 28.25 C-3.3125 38.48 -3.3125 48.71 -3.3125 59.25 C7.12147225 56.45841958 7.12147225 56.45841958 13.6875 50.25 C12.6975 49.92 11.7075 49.59 10.6875 49.25 C12.09030696 46.44438607 13.7384005 46.24319493 16.625 45.125 C17.52089844 44.77179688 18.41679688 44.41859375 19.33984375 44.0546875 C21.6875 43.25 21.6875 43.25 23.6875 43.25 C23.3575 47.87 23.0275 52.49 22.6875 57.25 C21.0375 56.92 19.3875 56.59 17.6875 56.25 C16.05034204 57.45280993 14.41663034 58.66087034 12.80859375 59.90234375 C4.50501972 65.17809521 -6.85328866 65.17657506 -16.3125 64.25 C-21.61077715 62.99767995 -25.93300692 61.35959226 -30.1875 57.9375 C-32.23055062 55.91730072 -32.23055062 55.91730072 -35.125 56.5 C-35.846875 56.7475 -36.56875 56.995 -37.3125 57.25 C-38.8581757 52.61297289 -38.36985628 48.12528349 -38.3125 43.25 C-34.6825 44.57 -31.0525 45.89 -27.3125 47.25 C-27.3125 48.24 -27.3125 49.23 -27.3125 50.25 C-26.38077179 52.85190058 -25.71759009 53.99479324 -23.359375 55.48046875 C-22.22242188 55.95419922 -22.22242188 55.95419922 -21.0625 56.4375 C-20.31484375 56.76105469 -19.5671875 57.08460937 -18.796875 57.41796875 C-15.7819104 58.50016223 -15.7819104 58.50016223 -10.3125 59.25 C-10.3125 49.02 -10.3125 38.79 -10.3125 28.25 C-15.5925 28.25 -20.8725 28.25 -26.3125 28.25 C-26.3125 26.27 -26.3125 24.29 -26.3125 22.25 C-21.0325 22.25 -15.7525 22.25 -10.3125 22.25 C-11.9625 20.6 -13.6125 18.95 -15.3125 17.25 C-18.1088658 13.48937013 -18.98129436 10.9315605 -18.3125 6.25 C-16.67814595 3.21477105 -15.256947 0.96647703 -12.5 -1.125 C-7.73869727 -2.48537221 -4.38912283 -2.31878187 0 0 Z" transform="translate(41.3125,12.75)"/>
  <path fill="currentColor" d="M0 0 C3.5625 0.3125 3.5625 0.3125 5.5 1.4375 C7.09240283 4.24762264 7.01569325 6.14014724 6.5625 9.3125 C4.58363939 12.09756308 3.40317767 13.12334752 0.0625 13.875 C-2.4375 13.3125 -2.4375 13.3125 -4.8125 11.1875 C-6.4375 8.3125 -6.4375 8.3125 -6.3125 5.125 C-5.03605468 1.02214003 -4.32440699 0.39312791 0 0 Z" transform="translate(34.4375,15.6875)"/>
</svg>
`;

// 全局状态
let isAutoScrolling = false;
let autoScrollState = {
  targetPostPath: null,
  targetListName: null,
  isPaused: false,
  isStopped: false,
  scrollCount: 0,
  startTime: null
};

// 配置（可以从chrome.storage读取）
let scrollConfig = {
  scrollDistance: 2000, // 每次滚动距离，单位：像素
  scrollDelay: 300, // 滚动间隔，单位：毫秒
  timeout: 0, // 0表示不限时，单位：毫秒
  maxScrolls: 0 // 0表示不限次数
};

// 工具函数：从帖子元素提取信息
function extractPostInfo(articleElement) {
  try {
    // 提取帖子路径
    const linkElement = articleElement.querySelector('a[href*="/status/"]');
    if (!linkElement) return null;

    const href = linkElement.getAttribute('href');
    const match = href.match(/(\/[^\/]+\/status\/\d+)/);
    if (!match) return null;

    const postPath = match[1];
    const postUrl = `https://x.com${postPath}`;

    // 提取帖子文本（前20个字符作为默认锚点名称）
    const textElement = articleElement.querySelector('[data-testid="tweetText"]');
    const text = textElement ? textElement.textContent.trim() : '';
    const anchorName = text.substring(0, 20) + (text.length > 20 ? '...' : '');

    // 提取帖子时间
    const timeElement = articleElement.querySelector('time');
    const postTime = timeElement ? timeElement.getAttribute('datetime') : new Date().toISOString();

    return {
      postPath,
      postUrl,
      anchorName: anchorName || '未命名帖子',
      postTime
    };
  } catch (error) {
    console.error('提取帖子信息失败:', error);
    return null;
  }
}

// 工具函数：获取当前激活的列表名称
function getCurrentListName() {
  try {
    // 查找激活的标签（aria-selected="true"）
    const activeTab = document.querySelector('[role="tab"][aria-selected="true"]');
    if (!activeTab) return '首页';

    const spanElement = activeTab.querySelector('span.css-1jxf684');
    return spanElement ? spanElement.textContent.trim() : '首页';
  } catch (error) {
    console.error('获取列表名称失败:', error);
    return '首页';
  }
}

// 创建锚点按钮
function createAnchorButton(postInfo, isActive = false) {
  const button = document.createElement('div');
  button.className = 'x-anchor-button';
  button.setAttribute('data-post-path', postInfo.postPath);
  button.innerHTML = isActive ? ANCHOR_ICON_BLUE : ANCHOR_ICON_GRAY;
  button.title = isActive ? '取消锚点' : '设置锚点';

  button.addEventListener('click', async (e) => {
    e.preventDefault();
    e.stopPropagation();
    await handleAnchorButtonClick(button, postInfo);
  });

  return button;
}

// 处理锚点按钮点击
async function handleAnchorButtonClick(button, postInfo) {
  const listName = getCurrentListName();
  const existingAnchor = await AnchorStorage.getAnchor(postInfo.postPath, listName);

  if (existingAnchor) {
    // 删除锚点
    await AnchorStorage.deleteAnchor(existingAnchor.id);
    button.innerHTML = ANCHOR_ICON_GRAY;
    button.title = '设置锚点';

    // 移除高亮
    const article = button.closest('article');
    if (article) {
      article.classList.remove('x-anchor-highlighted');
    }

    showToast('锚点已删除');
  } else {
    // 添加锚点
    const anchorData = {
      anchorName: postInfo.anchorName,
      listName: listName,
      postPath: postInfo.postPath,
      postUrl: postInfo.postUrl,
      postTime: postInfo.postTime,
      createTime: new Date().toISOString()
    };

    await AnchorStorage.saveAnchor(anchorData);
    button.innerHTML = ANCHOR_ICON_BLUE;
    button.title = '取消锚点';

    showToast(`锚点已设置: ${anchorData.anchorName}`);
  }
}

// 显示提示消息
function showToast(message, duration = 2000) {
  const toast = document.createElement('div');
  toast.className = 'x-anchor-toast';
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
  }, duration);
}

// 检查帖子是否已设置锚点
async function checkAndUpdateAnchorButton(articleElement) {
  const postInfo = extractPostInfo(articleElement);
  if (!postInfo) return;

  const listName = getCurrentListName();
  const existingAnchor = await AnchorStorage.getAnchor(postInfo.postPath, listName);

  // 查找按钮容器（三点菜单所在的容器）
  const buttonContainer = articleElement.querySelector('[role="group"]');
  if (!buttonContainer) return;

  // 检查是否已经添加了锚点按钮
  let anchorButton = buttonContainer.querySelector('.x-anchor-button');

  if (!anchorButton) {
    // 创建新按钮
    anchorButton = createAnchorButton(postInfo, !!existingAnchor);
    // 插入到三点菜单之前
    const moreButton = buttonContainer.querySelector('[data-testid="caret"]')?.parentElement;
    if (moreButton) {
      buttonContainer.insertBefore(anchorButton, moreButton);
    } else {
      buttonContainer.appendChild(anchorButton);
    }
  } else {
    // 更新现有按钮状态
    anchorButton.innerHTML = existingAnchor ? ANCHOR_ICON_BLUE : ANCHOR_ICON_GRAY;
    anchorButton.title = existingAnchor ? '取消锚点' : '设置锚点';
  }

  // 高亮已设置锚点的帖子
  if (existingAnchor) {
    articleElement.classList.add('x-anchor-highlighted');
  } else {
    articleElement.classList.remove('x-anchor-highlighted');
  }
}

// 处理所有帖子
async function processAllPosts() {
  const articles = document.querySelectorAll('article[data-testid="tweet"]');
  for (const article of articles) {
    await checkAndUpdateAnchorButton(article);
  }
}

// 监听DOM变化
function observeDOMChanges() {
  const observer = new MutationObserver((mutations) => {
    // 检查是否有新的帖子元素
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          // 检查是否是帖子元素或包含帖子元素
          if (node.matches && node.matches('article[data-testid="tweet"]')) {
            checkAndUpdateAnchorButton(node);
          } else if (node.querySelectorAll) {
            const articles = node.querySelectorAll('article[data-testid="tweet"]');
            articles.forEach(article => checkAndUpdateAnchorButton(article));
          }
        }
      }
    }
  });

  // 开始观察
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  return observer;
}

// 自动滚动定位功能
async function scrollToAnchor(postPath, listName) {
  // 重置状态
  autoScrollState = {
    targetPostPath: postPath,
    targetListName: listName,
    isPaused: false,
    isStopped: false,
    scrollCount: 0,
    startTime: Date.now()
  };

  isAutoScrolling = true;
  showScrollControls();

  // 检查当前列表是否正确
  const currentList = getCurrentListName();
  if (currentList !== listName) {
    // 需要切换列表
    const switched = await switchToList(listName);
    if (!switched) {
      showToast(`无法切换到列表: ${listName}`);
      stopAutoScroll();
      return;
    }
    // 等待列表加载
    await sleep(1000);
  }

  // 开始滚动
  await performAutoScroll();
}

// 切换到指定列表
async function switchToList(listName) {
  try {
    const maxAttempts = 10;
    const delayBetweenAttempts = 500;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      console.log(`尝试切换到列表 "${listName}" (${attempt + 1}/${maxAttempts})`);

      // 查找所有标签
      const tabs = document.querySelectorAll('[role="tab"]');

      if (tabs.length > 0) {
        console.log(`找到 ${tabs.length} 个标签`);
        for (const tab of tabs) {
          const spanElement = tab.querySelector('span.css-1jxf684');
          if (spanElement && spanElement.textContent.trim() === listName) {
            console.log(`找到目标列表 "${listName}"，点击切换`);
            tab.click();
            return true;
          }
        }
      } else {
        console.log('还未找到任何标签，等待后重试');
      }

      // 如果没找到，等待后重试
      await sleep(delayBetweenAttempts);
    }

    console.error(`尝试 ${maxAttempts} 次后仍无法找到列表 "${listName}"`);
    return false;
  } catch (error) {
    console.error('切换列表失败:', error);
    return false;
  }
}

// 执行自动滚动
async function performAutoScroll() {
  while (!autoScrollState.isStopped) {
    // 检查是否暂停
    if (autoScrollState.isPaused) {
      await sleep(100);
      continue;
    }

    // 检查超时
    if (scrollConfig.timeout > 0) {
      const elapsed = Date.now() - autoScrollState.startTime;
      if (elapsed > scrollConfig.timeout) {
        showToast('滚动超时');
        stopAutoScroll();
        break;
      }
    }

    // 检查最大滚动次数
    if (scrollConfig.maxScrolls > 0 && autoScrollState.scrollCount >= scrollConfig.maxScrolls) {
      showToast('已达到最大滚动次数');
      stopAutoScroll();
      break;
    }

    // 检查是否找到目标帖子
    const found = checkIfPostExists(autoScrollState.targetPostPath);
    if (found) {
      highlightPost(found);
      showToast('已找到锚点帖子啦！');
      stopAutoScroll();
      break;
    }

    // 记录滚动前的高度
    const heightBefore = document.documentElement.scrollHeight;
    console.log(`滚动前高度: ${heightBefore}`);

    // 滚动
    window.scrollBy(0, getScrollDistance());
    autoScrollState.scrollCount++;

    // 等待加载
    await sleep(getScrollDelay());

    // 检查滚动条是否到达底部
    const scrollHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const clientHeight = window.innerHeight;
    const isAtBottom = (scrollHeight - scrollTop - clientHeight) < 100;

    if (isAtBottom) {
      // 滚动条到达底部，进行重试检测
      let heightChanged = false;

      for (let i = 0; i < 10; i++) {
        await sleep(500);
        const currentHeight = document.documentElement.scrollHeight;

        if (currentHeight > heightBefore) {
          // 高度增加了，内容加载了
          heightChanged = true;
          break;
        }
      }

      if (!heightChanged) {
        // 5秒后高度仍未变化，确认到达真正的底部
        showToast('已到达底部，未找到锚点帖子');
        stopAutoScroll();
        break;
      }

      // 如果高度变化了，继续下一轮滚动
    }

    // 如果不在底部，继续下一轮滚动
  }
}

// 检查帖子是否存在于当前页面
function checkIfPostExists(postPath) {
  const articles = document.querySelectorAll('article[data-testid="tweet"]');
  for (const article of articles) {
    const postInfo = extractPostInfo(article);
    if (postInfo && postInfo.postPath === postPath) {
      return article;
    }
  }
  return null;
}

// 高亮显示帖子
function highlightPost(articleElement) {
  articleElement.classList.add('x-anchor-target');
  articleElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // 3秒后移除高亮
  setTimeout(() => {
    articleElement.classList.remove('x-anchor-target');
  }, 3000);
}

// 获取滚动距离
function getScrollDistance() {
  return scrollConfig.scrollDistance || 1000;
}

// 获取滚动延迟
function getScrollDelay() {
  return scrollConfig.scrollDelay || 300;
}

// 显示滚动控制按钮
function showScrollControls() {
  let controls = document.getElementById('x-anchor-scroll-controls');
  if (!controls) {
    controls = document.createElement('div');
    controls.id = 'x-anchor-scroll-controls';
    controls.innerHTML = `
      <button id="x-anchor-pause-btn">暂停</button>
      <button id="x-anchor-stop-btn">停止</button>
    `;
    document.body.appendChild(controls);

    document.getElementById('x-anchor-pause-btn').addEventListener('click', togglePause);
    document.getElementById('x-anchor-stop-btn').addEventListener('click', stopAutoScroll);
  }

  controls.style.display = 'flex';
  updateScrollInfo();
}

// 隐藏滚动控制按钮
function hideScrollControls() {
  const controls = document.getElementById('x-anchor-scroll-controls');
  if (controls) {
    controls.style.display = 'none';
  }
}

// 更新滚动信息
function updateScrollInfo() {
  const info = document.getElementById('x-anchor-scroll-info');
  if (info) {
    info.textContent = `滚动次数: ${autoScrollState.scrollCount}`;
  }
}

// 切换暂停/继续
function togglePause() {
  autoScrollState.isPaused = !autoScrollState.isPaused;
  const btn = document.getElementById('x-anchor-pause-btn');
  if (btn) {
    btn.textContent = autoScrollState.isPaused ? '继续' : '暂停';
  }
}

// 停止自动滚动
function stopAutoScroll() {
  autoScrollState.isStopped = true;
  isAutoScrolling = false;
  hideScrollControls();
}

// 辅助函数：延迟
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 监听来自popup的消息
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'ping') {
    // 响应 ping 消息，表示 content script 已就绪
    console.log('收到 ping，返回 ready');
    sendResponse({ ready: true });
  } else if (message.action === 'scrollToAnchor') {
    console.log('收到滚动定位消息:', message);
    scrollToAnchor(message.postPath, message.listName);
    sendResponse({ success: true });
  } else if (message.action === 'updateConfig') {
    scrollConfig = { ...scrollConfig, ...message.config };
    sendResponse({ success: true });
  }
  return true; // 保持消息通道开放，支持异步响应
});

// 初始化
function init() {
  // 检查是否在X.com首页
  if (!window.location.href.includes('x.com') && !window.location.href.includes('twitter.com')) {
    return;
  }

  // 处理现有帖子
  processAllPosts();

  // 监听DOM变化
  observeDOMChanges();

  console.log('X Timeline Anchor插件已加载');
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
