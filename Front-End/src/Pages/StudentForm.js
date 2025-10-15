import React, { useState } from "react";
import Head from "../Components/Head";
import Textfield from "../Components/Textfield";
import Label from "../Components/Label";
function StudentForm({ form, setForm, isEdit, addStudent, updateStudent }) {
  const services = [{ title: "name" }, { title: "age" }, { title: "class" }];
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    isEdit ? updateStudent() : addStudent();
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          gap: 5,
          width: "50%",
          margin: "20px auto",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <Head title="Student Data Form" />
        {services.map((service, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <Label>{service.title}</Label>
            <Textfield
              title={service.title}
              value={form[service.title] || ""}
              change={handleChange}
            />
          </div>
        ))}
        <button
          type="submit"
          style={{
            width: "150px",
            padding: "10px",
            backgroundColor: isEdit ? "#273127ff" : "#3618deff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {isEdit ? " Update Student" : " Add Student"}
        </button>
      </form>
    </>
  );
}

export default StudentForm;
