// src/HomePage.js
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const navigate = useNavigate();

  // Load danh sách
  useEffect(() => {
    axios.get("http://localhost:5000/api/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  // XÓA học sinh
  const handleDelete = (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa học sinh này?")) return;

    axios.delete(`http://localhost:5000/api/students/${id}`)
      .then(() => {
        setStudents(prev => prev.filter(s => s._id !== id));
      })
      .catch(err => console.error(err));
  };

  // TÌM KIẾM
  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // SẮP XẾP
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const A = a.name.toLowerCase();
    const B = b.name.toLowerCase();
    if (A < B) return sortAsc ? -1 : 1;
    if (A > B) return sortAsc ? 1 : -1;
    return 0;
  });

  // THÊM học sinh
  const handleAddStudent = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/students", {
      name, age: Number(age), class: stuClass
    })
      .then(res => {
        setStudents(prev => [...prev, res.data]);
        setName(""); setAge(""); setStuClass("");
      });
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      
      <h1 style={{ textAlign: "center", marginBottom: "20px", color: "#444" }}>
        Quản lý học sinh
      </h1>

      {/* Thanh tìm kiếm + nút sắp xếp */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="🔍 Tìm kiếm theo tên..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={() => setSortAsc(prev => !prev)}
          style={{
            padding: "10px 15px",
            backgroundColor: "#4C8BF5",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Sắp xếp {sortAsc ? "↑" : "↓"}
        </button>
      </div>

      {/* FORM thêm học sinh */}
      <form
        onSubmit={handleAddStudent}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "25px"
        }}
      >
        <input
          type="text"
          placeholder="Tên"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        />

        <input
          type="number"
          placeholder="Tuổi"
          value={age}
          onChange={e => setAge(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        />

        <input
          type="text"
          placeholder="Lớp"
          value={stuClass}
          onChange={e => setStuClass(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#28A745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Thêm +
        </button>
      </form>

      {/* BẢNG HỌC SINH */}
      <table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  }}
>
  <thead style={{ backgroundColor: "#f0f0f0" }}>
    <tr>
      <th style={{ padding: "12px", textAlign: "center" }}>Tên</th>
      <th style={{ padding: "12px", textAlign: "center" }}>Tuổi</th>
      <th style={{ padding: "12px", textAlign: "center" }}>Lớp</th>
      <th style={{ padding: "12px", textAlign: "center" }}>Hành động</th>
    </tr>
  </thead>

  <tbody>
    {sortedStudents.length === 0 ? (
      <tr>
        <td colSpan="4" style={{ padding: "15px", textAlign: "center" }}>
          Không có dữ liệu
        </td>
      </tr>
    ) : (
      sortedStudents.map(s => (
        <tr key={s._id}>
          <td style={{ padding: "10px", borderBottom: "1px solid #eee", textAlign: "center" }}>
            {s.name}
          </td>

          <td style={{ padding: "10px", borderBottom: "1px solid #eee", textAlign: "center" }}>
            {s.age}
          </td>

          <td style={{ padding: "10px", borderBottom: "1px solid #eee", textAlign: "center" }}>
            {s.class}
          </td>

          <td style={{ padding: "10px", borderBottom: "1px solid #eee", textAlign: "center" }}>
            <button
              onClick={() => navigate(`/edit/${s._id}`)}
              style={{
                padding: "6px 12px",
                marginRight: "8px",
                backgroundColor: "#FFC107",
                border: "none",
                color: "white",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Sửa
            </button>

            <button
              onClick={() => handleDelete(s._id)}
              style={{
                padding: "6px 12px",
                backgroundColor: "#DC3545",
                border: "none",
                color: "white",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Xóa
            </button>
          </td>
        </tr>
      ))
    )}
  </tbody>
</table>


    </div>
  );
}

export default HomePage;
