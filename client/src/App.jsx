import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import "./App.css";
import { useState } from "react";
import Layout from "./components/Layout";
import StatsBar from "./components/StatsBar";
import AddStudentForm from "./components/AddStudentForm";

const initialStudents = [
 { id: 1, name: "Anna", age: 21, enrolled: true, grade: 92 },
 { id: 2, name: "John", age: 22, enrolled: true, grade: 45 },
 { id: 3, name: "Maria", age: 19, enrolled: false, grade: 78 },
 { id: 4, name: "Sara", age: 20, enrolled: true, grade: 88 },
 { id: 5, name: "Kevin", age: 23, enrolled: false, grade: 94}
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  function handleDelete(id){
    setStudents(students => students.filter((student) => student.id !== id));
  }

  function handleToggleEnrolled(id) {
    setStudents(students => students.map(
      student => student.id === id ? {...student, enrolled: !student.enrolled} : student
    ));
  }
  
  function handleAdd(name, age){
    setStudents(students => [...students, { id: Date.now(), name: name.trim(), age: Number(age), enrolled: false, grade: 0 }]);
  }

  return (
    <Layout>  
      <Header title="Student Hub" subtitle="Manage your students" count={students.length}/>
      <StatsBar total={students.length} enrolled={students.filter(student => student.enrolled).length}></StatsBar>
      <AddStudentForm onAdd={handleAdd}></AddStudentForm>
      <button onClick={() => setStudents([...students].sort((a, b) => b.grade - a.grade))}>Sort by grade</button>      <StudentList students={students} onDelete={handleDelete} onHandleEnrolled={handleToggleEnrolled}/>
      <Footer credits="CSC408 Student Hub"/>
    </Layout>
  );
}

export default App;