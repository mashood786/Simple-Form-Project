import React from "react";
import StudentItem from "./StudentItem";
function StudentList({ students, editStudent, deleteStudent }) {
  const thStyle = {
    padding: "12px",
    border: "1px solid #ddd",
  };
  return (
    <div style={{ width: "100%" }}>
      <h3
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#333",
          fontFamily: "Arial, sans-serif",
        }}
      >
        Student List
      </h3>
      <table
        border="1"
        cellPadding="8"
        width="100%"
        style={{
          borderCollapse: "collapse",
          textAlign: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#2ad7f5ff", color: "white" }}>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Age</th>
            <th style={thStyle}>Class</th>
            <th style={thStyle}>Update</th>
            <th style={thStyle}>Delete</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <StudentItem
                key={student.id}
                student={student}
                editStudent={editStudent}
                deleteStudent={deleteStudent}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No Students Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
