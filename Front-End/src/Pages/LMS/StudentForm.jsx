import React, { useEffect, useState } from "react";

function StudentForm() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    id: "",
    reg_no: "",
    name: "",
    age: "",
    semester: "",
    section: "",
    session: "",
  });

  useEffect(() => {
    fetch("http://localhost:8080/students_api/students.php")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    const method = form.id ? "PUT" : "POST";
    fetch("http://localhost:8080/students_api/students.php", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => window.location.reload());
  };

  const handleEdit = (student) => setForm(student);

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/students_api/students.php?id=${id}`, {
      method: "DELETE",
    }).then(() => window.location.reload());
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h2 style={{ textAlign: "center", color: "#2c3e50" }}>🎓 Students</h2>

      {/* Form */}
      <div
        style={{
          background: "#ecf0f1",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "600px",
          margin: "0 auto 20px",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <input
            name="reg_no"
            placeholder="Reg No"
            value={form.reg_no}
            onChange={handleChange}
            style={{
              flex: "1",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            style={{
              flex: "1",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <input
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            style={{
              flex: "1",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <input
            name="semester"
            placeholder="Semester"
            value={form.semester}
            onChange={handleChange}
            style={{
              flex: "1",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <input
            name="section"
            placeholder="Section"
            value={form.section}
            onChange={handleChange}
            style={{
              flex: "1",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <input
            name="session"
            placeholder="Session"
            value={form.session}
            onChange={handleChange}
            style={{
              flex: "1",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>
        <button
          onClick={handleSubmit}
          style={{
            marginTop: "15px",
            width: "100%",
            padding: "12px",
            backgroundColor: form.id ? "#e67e22" : "#27ae60",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          {form.id ? "Update Student" : "Add Student"}
        </button>
      </div>

      {/* Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        <thead>
          <tr style={{ background: "#34495e", color: "white" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Reg No
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Age</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Semester
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Section
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Session
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr
              key={s.id}
              style={{
                background: i % 2 === 0 ? "#f9f9f9" : "#ffffff",
                textAlign: "center",
              }}
            >
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                {s.id}
              </td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                {s.reg_no}
              </td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                {s.name}
              </td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                {s.age}
              </td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                {s.semester}
              </td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                {s.section}
              </td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                {s.session}
              </td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                <button
                  onClick={() => handleEdit(s)}
                  style={{
                    background: "#2980b9",
                    color: "white",
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "4px",
                    marginRight: "5px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  style={{
                    background: "#c0392b",
                    color: "white",
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentForm;
