// 存储管理模块 - 处理锚点数据的增删改查

const STORAGE_KEY = 'x-timeline-anchors';

// 锚点数据结构
// {
//   id: string (唯一标识，使用 postPath + listName 的组合)
//   anchorName: string (锚点名称，默认帖子前20字符)
//   listName: string (列表名称)
//   postPath: string (帖子定位路径，格式: /username/status/1234567890)
//   postUrl: string (帖子完整URL，格式: https://x.com/username/status/1234567890)
//   postTime: string (帖子发布时间，ISO格式)
//   createTime: string (锚点创建时间，ISO格式)
// }

class AnchorStorage {
  // 生成锚点ID
  static generateId(postPath, listName) {
    return `${postPath}::${listName}`;
  }

  // 获取所有锚点
  static async getAllAnchors() {
    try {
      const result = await chrome.storage.local.get(STORAGE_KEY);
      return result[STORAGE_KEY] || [];
    } catch (error) {
      console.error('获取锚点失败:', error);
      return [];
    }
  }

  // 根据ID获取锚点
  static async getAnchorById(id) {
    const anchors = await this.getAllAnchors();
    return anchors.find(anchor => anchor.id === id);
  }

  // 根据帖子路径和列表名获取锚点
  static async getAnchor(postPath, listName) {
    const id = this.generateId(postPath, listName);
    return await this.getAnchorById(id);
  }

  // 添加或更新锚点
  static async saveAnchor(anchorData) {
    try {
      const anchors = await this.getAllAnchors();
      const id = this.generateId(anchorData.postPath, anchorData.listName);

      // 检查是否已存在
      const existingIndex = anchors.findIndex(anchor => anchor.id === id);

      const anchor = {
        id,
        anchorName: anchorData.anchorName,
        listName: anchorData.listName,
        postPath: anchorData.postPath,
        postUrl: anchorData.postUrl,
        postTime: anchorData.postTime,
        createTime: anchorData.createTime || new Date().toISOString()
      };

      if (existingIndex >= 0) {
        // 更新现有锚点
        anchors[existingIndex] = { ...anchors[existingIndex], ...anchor };
      } else {
        // 添加新锚点
        anchors.push(anchor);
      }

      await chrome.storage.local.set({ [STORAGE_KEY]: anchors });
      return anchor;
    } catch (error) {
      console.error('保存锚点失败:', error);
      throw error;
    }
  }

  // 删除锚点
  static async deleteAnchor(id) {
    try {
      const anchors = await this.getAllAnchors();
      const filteredAnchors = anchors.filter(anchor => anchor.id !== id);
      await chrome.storage.local.set({ [STORAGE_KEY]: filteredAnchors });
      return true;
    } catch (error) {
      console.error('删除锚点失败:', error);
      return false;
    }
  }

  // 更新锚点信息
  static async updateAnchor(id, updates) {
    try {
      const anchors = await this.getAllAnchors();
      const index = anchors.findIndex(anchor => anchor.id === id);

      if (index >= 0) {
        anchors[index] = { ...anchors[index], ...updates };
        await chrome.storage.local.set({ [STORAGE_KEY]: anchors });
        return anchors[index];
      }
      return null;
    } catch (error) {
      console.error('更新锚点失败:', error);
      return null;
    }
  }

  // 导出所有锚点（JSON格式）
  static async exportAnchors() {
    const anchors = await this.getAllAnchors();
    return JSON.stringify(anchors, null, 2);
  }

  // 导入锚点（JSON格式）
  static async importAnchors(jsonString, overwrite = false) {
    try {
      const importedAnchors = JSON.parse(jsonString);

      if (!Array.isArray(importedAnchors)) {
        throw new Error('导入数据格式错误');
      }

      if (overwrite) {
        // 覆盖模式：直接替换所有数据
        await chrome.storage.local.set({ [STORAGE_KEY]: importedAnchors });
      } else {
        // 合并模式：保留现有数据，添加新数据
        const existingAnchors = await this.getAllAnchors();
        const existingIds = new Set(existingAnchors.map(a => a.id));

        const newAnchors = importedAnchors.filter(a => !existingIds.has(a.id));
        const mergedAnchors = [...existingAnchors, ...newAnchors];

        await chrome.storage.local.set({ [STORAGE_KEY]: mergedAnchors });
      }

      return true;
    } catch (error) {
      console.error('导入锚点失败:', error);
      throw error;
    }
  }

  // 清空所有锚点
  static async clearAll() {
    try {
      await chrome.storage.local.set({ [STORAGE_KEY]: [] });
      return true;
    } catch (error) {
      console.error('清空锚点失败:', error);
      return false;
    }
  }

  // 搜索锚点
  static async searchAnchors(keyword) {
    const anchors = await this.getAllAnchors();
    const lowerKeyword = keyword.toLowerCase();

    return anchors.filter(anchor =>
      anchor.anchorName.toLowerCase().includes(lowerKeyword) ||
      anchor.listName.toLowerCase().includes(lowerKeyword) ||
      anchor.postPath.toLowerCase().includes(lowerKeyword) ||
      anchor.postUrl.toLowerCase().includes(lowerKeyword)
    );
  }

  // 按列表名获取锚点
  static async getAnchorsByList(listName) {
    const anchors = await this.getAllAnchors();
    return anchors.filter(anchor => anchor.listName === listName);
  }
}

// 导出供其他脚本使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AnchorStorage;
}
