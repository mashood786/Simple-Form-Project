import React from "react";

function StudentItem({ student, editStudent, deleteStudent }) {
  const services = ["name", "age", "class"];
  const tdStyle = {
    padding: "10px",
    textAlign: "center",
    border: "1px solid #ddd",
  };

  const btnEdit = {
    padding: "10px 22px",
    backgroundColor: "#0047AB",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };

  const btnDelete = {
    padding: "10px 22px",
    backgroundColor: "#2c1ec4ff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };
  return (
    <>
      <tr style={{ borderBottom: "1px solid #ddd" }}>
        <td style={tdStyle}>{student.name}</td>
        <td style={tdStyle}>{student.age}</td>
        <td style={tdStyle}>{student.class}</td>
        <td style={tdStyle}>
          <button style={btnEdit} onClick={() => editStudent(student)}>
            Edit
          </button>
        </td>
        <td style={tdStyle}>
          <button style={btnDelete} onClick={() => deleteStudent(student.id)}>
            Delete
          </button>
        </td>
      </tr>
    </>
  );
}

export default StudentItem;
