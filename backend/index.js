import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Student from "./Student.js"; // import model Student

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());          // cho phép frontend truy cập API
app.use(express.json());  // parse JSON request

// Kết nối MongoDB
mongoose.connect("mongodb://localhost:27017/student_db")
  .then(() => console.log("✅ Đã kết nối MongoDB thành công"))
  .catch(err => console.error("❌ Lỗi kết nối MongoDB:", err));

// API GET danh sách học sinh
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find(); // lấy tất cả học sinh
    res.json(students);                     // trả về mảng JSON
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route test
app.get("/", (req, res) => {
  res.send("Backend Express đang chạy!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});

// API POST: thêm học sinh mới
app.post("/api/students", async (req, res) => {
  try {
    // Tạo mới document Student từ req.body
    const newStudent = await Student.create(req.body);

    // Trả về học sinh vừa tạo với mã 201
    res.status(201).json(newStudent);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Cập nhật học sinh theo ID
app.put("/api/students/:id", async (req, res) => {
  try {
    const updatedStu = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // trả về document đã cập nhật
    );

    if (!updatedStu) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.json(updatedStu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// giả sử bạn đã require Student và app trước đó
// const Student = require('./models/Student');

app.delete('/api/students/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Đã xóa học sinh", id: deleted._id });
  } catch (err) {
    console.error("DELETE /api/students/:id error:", err);
    res.status(500).json({ error: err.message });
  }
});
