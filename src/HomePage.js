// src/HomePage.js
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const navigate = useNavigate();

  // Lấy danh sách học sinh
  useEffect(() => {
    axios.get("http://localhost:5000/api/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  // Thêm học sinh
  const handleAddStudent = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/students", {
      name, age: Number(age), class: stuClass
    })
    .then(res => {
      setStudents(prev => [...prev, res.data]);
      setName(""); setAge(""); setStuClass("");
    })
    .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh sách học sinh</h1>

      {/* Form thêm học sinh */}
      <form onSubmit={handleAddStudent} style={{ marginBottom: "20px" }}>
        <input type="text" placeholder="Tên" value={name} onChange={e => setName(e.target.value)} required />
        <input type="number" placeholder="Tuổi" value={age} onChange={e => setAge(e.target.value)} required />
        <input type="text" placeholder="Lớp" value={stuClass} onChange={e => setStuClass(e.target.value)} required />
        <button type="submit">Thêm</button>
      </form>

      {/* Bảng danh sách */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Tên</th>
            <th>Tuổi</th>
            <th>Lớp</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr><td colSpan="4">Chưa có học sinh nào</td></tr>
          ) : (
            students.map(s => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td>{s.class}</td>
                <td>
                  <button onClick={() => navigate(`/edit/${s._id}`)}>Sửa</button>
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
