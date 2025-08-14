const express = require("express");
const router = express.Router();
const ChatHistory = require("../models/ChatHistory");

// GET /chatHistory - 获取所有聊天记录
router.get("/", async (req, res) => {
  try {
    const chatHistory = await ChatHistory.getAll();
    res.json({
      success: true,
      data: chatHistory,
      count: chatHistory.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// GET /chatHistory/:id - 获取指定 ID 的聊天记录
router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const chat = await ChatHistory.getById(id);

    if (!chat) {
      return res.status(404).json({
        success: false,
        error: "Chat history not found",
      });
    }

    res.json({
      success: true,
      data: chat,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// POST /chatHistory - 创建新的聊天记录
router.post("/", async (req, res) => {
  try {
    const { message, user, ...otherData } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    const newChat = await ChatHistory.create({
      message,
      user,
      ...otherData,
    });

    res.status(201).json({
      success: true,
      data: newChat,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// PUT /chatHistory/:id - 更新指定 ID 的聊天记录
router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updateData = req.body;

    const updatedChat = await ChatHistory.update(id, updateData);

    if (!updatedChat) {
      return res.status(404).json({
        success: false,
        error: "Chat history not found",
      });
    }

    res.json({
      success: true,
      data: updatedChat,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// DELETE /chatHistory/:id - 删除指定 ID 的聊天记录
router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deletedChat = await ChatHistory.delete(id);

    if (!deletedChat) {
      return res.status(404).json({
        success: false,
        error: "Chat history not found",
      });
    }

    res.json({
      success: true,
      data: deletedChat,
      message: "Chat history deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// DELETE /chatHistory - 清空所有聊天记录
router.delete("/", async (req, res) => {
  try {
    const deletedCount = await ChatHistory.deleteAll();

    res.json({
      success: true,
      message: `Deleted ${deletedCount} chat history records`,
      deletedCount,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
