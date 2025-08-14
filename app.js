const express = require("express");
const cors = require("cors");
const { initDatabase } = require("./db/database");
const chatHistoryRoutes = require("./routes/chatHistory");

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.use("/api/chatHistory", chatHistoryRoutes);

// 根路由 - API 信息
app.get("/", (req, res) => {
  res.json({
    message: "lowdb Chat History API Server",
    version: "1.0.0",
    endpoints: {
      "GET /api/chatHistory": "Get all chat history",
      "GET /api/chatHistory/:id": "Get chat history by ID",
      "POST /api/chatHistory": "Create new chat history",
      "PUT /api/chatHistory/:id": "Update chat history by ID",
      "DELETE /api/chatHistory/:id": "Delete chat history by ID",
      "DELETE /api/chatHistory": "Delete all chat history",
    },
  });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found",
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: "Something went wrong!",
  });
});

// 启动服务器
async function startServer() {
  try {
    // 初始化数据库
    await initDatabase();
    console.log("Database initialized successfully");

    // 启动服务器
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
      console.log(`API documentation available at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
