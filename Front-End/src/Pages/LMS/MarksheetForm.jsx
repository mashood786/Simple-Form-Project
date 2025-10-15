import React, { useEffect, useState } from "react";

function MarksheetForm() {
  const [marks, setMarks] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({
    id: "",
    student_id: "",
    subject_id: "",
    mid: "",
    sessional: "",
    final: "",
    total: "",
    grade: "",
  });

  useEffect(() => {
    fetch("http://localhost:8080/students_api/marksheet.php")
      .then((res) => res.json())
      .then((data) => setMarks(data));

    fetch("http://localhost:8080/students_api/students.php")
      .then((res) => res.json())
      .then((data) => setStudents(data));

    fetch("http://localhost:8080/students_api/subjects.php")
      .then((res) => res.json())
      .then((data) => setSubjects(data));
  }, []);

  const calculateResults = (updatedForm) => {
    const mid = parseInt(updatedForm.mid) || 0;
    const sessional = parseInt(updatedForm.sessional) || 0;
    const final = parseInt(updatedForm.final) || 0;

    const total = mid + sessional + final;

    // Subject find by subject_id
    const subject = subjects.find(
      (s) => parseInt(s.id) === parseInt(updatedForm.subject_id)
    );

    // Auto fetch credit hours from subject table
    const creditHours = subject ? parseInt(subject.credit_hours) : 1;

    let grade = "F";

    if (creditHours === 3) {
      if (total >= 48) grade = "A";
      else if (total >= 39) grade = "B";
      else if (total >= 30) grade = "C";
      else if (total >= 24) grade = "D";
      else grade = "F";
    } else if (creditHours === 1) {
      if (total >= 16) grade = "A";
      else if (total >= 13) grade = "B";
      else if (total >= 10) grade = "C";
      else if (total >= 8) grade = "D";
      else grade = "F";
    }

    // return updated form with total, grade and credit hours
    return { ...updatedForm, total, grade, creditHours };
  };

  const handleChange = (e) => {
    const updatedForm = { ...form, [e.target.name]: e.target.value };
    setForm(calculateResults(updatedForm));
  };

  const handleSubmit = () => {
    const method = form.id ? "PUT" : "POST";
    fetch("http://localhost:8080/students_api/marksheet.php", {
      method,
      body: JSON.stringify(form),
    }).then(() => window.location.reload());
  };

  const handleEdit = (m) => setForm(m);

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/students_api/marksheet.php?id=${id}`, {
      method: "DELETE",
    }).then(() => window.location.reload());
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        padding: "25px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        background: "#f9f9f9",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>
        Marksheet Management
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
        <select
          name="student_id"
          value={form.student_id}
          onChange={handleChange}
          style={{
            flex: "1 1 48%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          name="subject_id"
          value={form.subject_id}
          onChange={handleChange}
          style={{
            flex: "1 1 48%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          <option value="">Select Subject</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          name="mid"
          placeholder="Mid Marks"
          value={form.mid}
          onChange={handleChange}
          style={{
            flex: "1 1 30%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />
        <input
          name="sessional"
          placeholder="Sessional Marks"
          value={form.sessional}
          onChange={handleChange}
          style={{
            flex: "1 1 30%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />
        <input
          name="final"
          placeholder="Final Marks"
          value={form.final}
          onChange={handleChange}
          style={{
            flex: "1 1 30%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />

        {/* Auto-calculated fields */}
        <input
          name="total"
          placeholder="Total Marks"
          value={form.total}
          readOnly
          style={{
            flex: "1 1 48%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            background: "#eee",
          }}
        />
        <input
          name="grade"
          placeholder="Grade"
          value={form.grade}
          readOnly
          style={{
            flex: "1 1 48%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            background: "#eee",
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
          {form.id ? "Update Marksheet" : "Add Marksheet"}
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
              Student
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Subject
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Mid</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Sessional
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Final</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Total</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Grade</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {marks.map((m) => (
            <tr key={m.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {m.id}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {students.find((s) => s.id === m.student_id)?.name ||
                  m.student_id}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {subjects.find((s) => s.id === m.subject_id)?.name ||
                  m.subject_id}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {m.mid}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {m.sessional}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {m.final}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {m.total}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {m.grade}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                <button
                  onClick={() => handleEdit(m)}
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
                  onClick={() => handleDelete(m.id)}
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

export default MarksheetForm;
