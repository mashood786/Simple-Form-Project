import React, { useState, useEffect } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";
function Main() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", age: "", class: "" });
  const [isEdit, setIsEdit] = useState(false);
  const fetchStudents = () => {
    fetch("http://localhost:8080/students_api/getStudents.php")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  };
  useEffect(() => {
    fetchStudents();
  }, []);
  const addStudent = () => {
    fetch("http://localhost:8080/students_api/addStudent.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => {
      fetchStudents();
      resetForm();
    });
  };
  const updateStudent = () => {
    console.log("Updating student:", form);
    fetch("http://localhost:8080/students_api/updateStudent.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => {
      fetchStudents();
      resetForm();
      setIsEdit(false);
    });
  };
  const deleteStudent = (id) => {
    fetch("http://localhost:8080/students_api/deleteStudent.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    }).then(() => fetchStudents());
  };
  const resetForm = () => setForm({ id: null, name: "", age: "", class: "" });

  return (
    <>
      <StudentForm
        form={form}
        setForm={setForm}
        isEdit={isEdit}
        addStudent={addStudent}
        updateStudent={updateStudent}
      />
      <StudentList
        students={students}
        editStudent={(student) => {
          setForm(student);
          setIsEdit(true);
        }}
        deleteStudent={deleteStudent}
      />
    </>
  );
}

export default Main;
