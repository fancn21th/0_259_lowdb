const { Low } = require("lowdb");
const { JSONFile } = require("lowdb/node");
const path = require("path");

// 数据库文件路径
const dbFile = path.join(__dirname, "db.json");

// 创建适配器
const adapter = new JSONFile(dbFile);

// 创建数据库实例
const db = new Low(adapter, {});

// 初始化数据库
async function initDatabase() {
  // 读取数据库文件
  await db.read();

  // 如果数据库为空，设置默认数据
  if (!db.data) {
    db.data = {
      chatHistory: [],
    };
    await db.write();
  }
}

module.exports = {
  db,
  initDatabase,
};
