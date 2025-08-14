const { db } = require("../db/database");

class ChatHistory {
  // 获取所有聊天记录
  static async getAll() {
    await db.read();
    return db.data.chatHistory || [];
  }

  // 根据 ID 获取聊天记录
  static async getById(id) {
    await db.read();
    if (!db.data.chatHistory) {
      return null;
    }
    return db.data.chatHistory.find((chat) => chat.id === id);
  }

  // 创建新的聊天记录
  static async create(chatData) {
    await db.read();

    // 确保 chatHistory 数组存在
    if (!db.data.chatHistory) {
      db.data.chatHistory = [];
    }

    // 生成新的 ID（简单递增）
    const maxId =
      db.data.chatHistory.length > 0
        ? Math.max(...db.data.chatHistory.map((chat) => chat.id))
        : 0;

    const newChat = {
      id: maxId + 1,
      message: chatData.message,
      user: chatData.user || "anonymous",
      timestamp: new Date().toISOString(),
      ...chatData,
    };

    db.data.chatHistory.push(newChat);
    await db.write();

    return newChat;
  }

  // 更新聊天记录
  static async update(id, updateData) {
    await db.read();
    
    if (!db.data.chatHistory) {
      return null;
    }

    const index = db.data.chatHistory.findIndex((chat) => chat.id === id);
    if (index === -1) {
      return null;
    }

    // 更新数据（保留 id 和 timestamp）
    db.data.chatHistory[index] = {
      ...db.data.chatHistory[index],
      ...updateData,
      id: id, // 确保 ID 不被修改
      updatedAt: new Date().toISOString(),
    };

    await db.write();
    return db.data.chatHistory[index];
  }

  // 删除聊天记录
  static async delete(id) {
    await db.read();
    
    if (!db.data.chatHistory) {
      return false;
    }

    const index = db.data.chatHistory.findIndex((chat) => chat.id === id);
    if (index === -1) {
      return false;
    }

    const deletedChat = db.data.chatHistory.splice(index, 1)[0];
    await db.write();

    return deletedChat;
  }

  // 清空所有聊天记录
  static async deleteAll() {
    await db.read();
    if (!db.data.chatHistory) {
      return 0;
    }
    const count = db.data.chatHistory.length;
    db.data.chatHistory = [];
    await db.write();
    return count;
  }
}

module.exports = ChatHistory;
