# lowdb Chat History API

一个基于 Node.js + Express + lowdb 的简单聊天记录 RESTful API 服务。

## 功能特性

- 基于 lowdb 的轻量级 JSON 文件数据库
- 完整的 CRUD 操作
- RESTful API 设计
- Express 框架
- CORS 支持

## 安装和运行

```bash
# 安装依赖
npm install

# 启动服务器
npm start

# 或者
npm run dev
```

服务器将在 `http://localhost:3000` 启动。

## API 接口

### 基础信息
- **GET** `/` - 获取 API 信息和可用端点

### ChatHistory CRUD 操作

#### 1. 获取所有聊天记录
- **GET** `/api/chatHistory`
- 响应示例：
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "message": "Hello World",
      "user": "john",
      "timestamp": "2025-08-14T10:30:00.000Z"
    }
  ],
  "count": 1
}
```

#### 2. 获取指定 ID 的聊天记录
- **GET** `/api/chatHistory/:id`
- 响应示例：
```json
{
  "success": true,
  "data": {
    "id": 1,
    "message": "Hello World",
    "user": "john",
    "timestamp": "2025-08-14T10:30:00.000Z"
  }
}
```

#### 3. 创建新的聊天记录
- **POST** `/api/chatHistory`
- 请求体：
```json
{
  "message": "Hello World",
  "user": "john"
}
```
- 响应示例：
```json
{
  "success": true,
  "data": {
    "id": 1,
    "message": "Hello World",
    "user": "john",
    "timestamp": "2025-08-14T10:30:00.000Z"
  }
}
```

#### 4. 更新聊天记录
- **PUT** `/api/chatHistory/:id`
- 请求体：
```json
{
  "message": "Updated message",
  "user": "jane"
}
```

#### 5. 删除指定聊天记录
- **DELETE** `/api/chatHistory/:id`

#### 6. 清空所有聊天记录
- **DELETE** `/api/chatHistory`

## 数据存储

数据存储在 `db/db.json` 文件中，采用 JSON 格式。

## 项目结构

```
├── app.js              # 主应用文件
├── package.json        # 项目配置文件
├── db/
│   ├── database.js     # 数据库初始化和配置
│   └── db.json         # 数据存储文件（自动生成）
├── models/
│   └── ChatHistory.js  # ChatHistory 模型
└── routes/
    └── chatHistory.js  # ChatHistory 路由
```

## 测试示例

使用 curl 或 Postman 测试 API：

```bash
# 创建聊天记录
curl -X POST http://localhost:3000/api/chatHistory \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello World", "user": "john"}'

# 获取所有聊天记录
curl http://localhost:3000/api/chatHistory

# 获取指定聊天记录
curl http://localhost:3000/api/chatHistory/1

# 更新聊天记录
curl -X PUT http://localhost:3000/api/chatHistory/1 \
  -H "Content-Type: application/json" \
  -d '{"message": "Updated message"}'

# 删除聊天记录
curl -X DELETE http://localhost:3000/api/chatHistory/1
```
