import React, { useEffect, useState } from "react";

function SubjectForm() {
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    credit_hours: "",
    teacher_id: "",
  });

  useEffect(() => {
    fetch("http://localhost:8080/students_api/subjects.php")
      .then((res) => res.json())
      .then((data) => setSubjects(data));

    fetch("http://localhost:8080/students_api/teachers.php")
      .then((res) => res.json())
      .then((data) => setTeachers(data));
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    const method = form.id ? "PUT" : "POST";
    fetch("http://localhost:8080/students_api/subjects.php", {
      method,
      body: JSON.stringify(form),
    }).then(() => window.location.reload());
  };

  const handleEdit = (s) => setForm(s);

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/students_api/subjects.php?id=${id}`, {
      method: "DELETE",
    }).then(() => window.location.reload());
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "25px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        background: "#f9f9f9",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>
        Subjects Management
      </h2>

      {/* Form */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "space-between",
        }}
      >
        <input
          name="name"
          placeholder="Subject Name"
          value={form.name}
          onChange={handleChange}
          style={{
            flex: "1 1 45%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        />
        <input
          name="credit_hours"
          placeholder="Credit Hours"
          value={form.credit_hours}
          onChange={handleChange}
          style={{
            flex: "1 1 45%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        />
        <select
          name="teacher_id"
          value={form.teacher_id}
          onChange={handleChange}
          style={{
            flex: "1 1 100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          <option value="">Select Teacher</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <button
          onClick={handleSubmit}
          style={{
            flex: "1 1 100%",
            padding: "12px",
            background: "#4CAF50",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontSize: "15px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          {form.id ? "Update Subject" : "Add Subject"}
        </button>
      </div>

      {/* Table */}
      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
          background: "#fff",
        }}
      >
        <thead>
          <tr
            style={{ background: "#4CAF50", color: "#fff", textAlign: "left" }}
          >
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Subject
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Credit Hours
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Teacher
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s) => (
            <tr
              key={s.id}
              style={{
                borderBottom: "1px solid #ddd",
                textAlign: "left",
              }}
            >
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {s.id}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {s.name}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {s.credit_hours}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {teachers.find((t) => t.id === s.teacher_id)?.name ||
                  "Not Assigned"}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                <button
                  onClick={() => handleEdit(s)}
                  style={{
                    padding: "6px 12px",
                    marginRight: "6px",
                    background: "#2196F3",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  style={{
                    padding: "6px 12px",
                    background: "#f44336",
                    color: "white",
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

export default SubjectForm;
