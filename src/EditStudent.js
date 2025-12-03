// src/EditStudent.js
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");

  // Lấy dữ liệu hiện tại của học sinh
  useEffect(() => {
    axios.get(`http://localhost:5000/api/students/${id}`)
      .then(res => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
      })
      .catch(err => console.error(err));
  }, [id]);

  // Cập nhật học sinh
  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/api/students/${id}`, {
      name, age: Number(age), class: stuClass
    })
    .then(res => {
      console.log("Đã cập nhật:", res.data);
      navigate("/"); // quay về danh sách
    })
    .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Chỉnh sửa học sinh</h1>
      <form onSubmit={handleUpdate}>
        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Tên" required />
        <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="Tuổi" required />
        <input type="text" value={stuClass} onChange={e => setStuClass(e.target.value)} placeholder="Lớp" required />
        <button type="submit">Cập nhật</button>
      </form>
    </div>
  );
}

export default EditStudent;
