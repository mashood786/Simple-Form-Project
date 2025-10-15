import React, { useState } from "react";
import StudentForm from "./StudentForm";
import SubjectForm from "./SubjectForm";
import TeacherForm from "./TeacherForm";
import MarksheetForm from "./MarksheetForm";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("students");

  const buttonStyle = (tab) => ({
    padding: "10px 20px",
    marginRight: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: activeTab === tab ? "#007BFF" : "#f1f1f1",
    color: activeTab === tab ? "white" : "black",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  });

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#333",
          fontSize: "28px",
        }}
      >
        Student Management Dashboard
      </h1>

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          style={buttonStyle("students")}
          onClick={() => setActiveTab("students")}
        >
          Students
        </button>
        <button
          style={buttonStyle("teachers")}
          onClick={() => setActiveTab("teachers")}
        >
          Teachers
        </button>
        <button
          style={buttonStyle("subjects")}
          onClick={() => setActiveTab("subjects")}
        >
          Subjects
        </button>
        <button
          style={buttonStyle("marksheet")}
          onClick={() => setActiveTab("marksheet")}
        >
          Mark Sheet
        </button>
      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        {activeTab === "students" && <StudentForm />}
        {activeTab === "teachers" && <TeacherForm />}
        {activeTab === "subjects" && <SubjectForm />}
        {activeTab === "marksheet" && <MarksheetForm />}
      </div>
    </div>
  );
}

export default Dashboard;
