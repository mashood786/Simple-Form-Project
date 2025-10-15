import React, { useEffect, useState } from "react";

function TeacherForm() {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", address: "" });

  useEffect(() => {
    fetch("http://localhost:8080/students_api/teachers.php")
      .then((res) => res.json())
      .then((data) => setTeachers(data));
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    const method = form.id ? "PUT" : "POST";
    fetch("http://localhost:8080/students_api/teachers.php", {
      method,
      body: JSON.stringify(form),
    }).then(() => window.location.reload());
  };

  const handleEdit = (t) => setForm(t);

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/students_api/teachers.php?id=${id}`, {
      method: "DELETE",
    }).then(() => window.location.reload());
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "30px auto",
        padding: "25px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        background: "#f9f9f9",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>
        Teachers Management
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
          placeholder="Teacher Name"
          value={form.name}
          onChange={handleChange}
          style={{
            flex: "1 1 48%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          style={{
            flex: "1 1 48%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        />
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
          {form.id ? "Update Teacher" : "Add Teacher"}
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
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Address
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {t.id}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {t.name}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {t.address}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                <button
                  onClick={() => handleEdit(t)}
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
                  onClick={() => handleDelete(t.id)}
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

export default TeacherForm;
