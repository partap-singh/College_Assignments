
import { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", age: 22, course: "Java" }
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("Java");

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || age === "" || Number(age) <= 0) {
      alert("Please enter valid student details");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      age: age,
      course: course
    };

    setStudents([...students, newStudent]);

    setName("");
    setAge("");
    setCourse("Java");
  }

  return (
    <div className="container">

      <h2 color="black">Student Management System</h2>

      <p className="subtitle">
        Illustrative working example of the expected functionality.
      </p>

      <h3>Add New Student</h3>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          min="1"
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="Java">Java</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="C++">C++</option>
        </select>

        <button type="submit">Add Student</button>

      </form>

      <hr />

      <h3 className="list-heading">
        Student List ({students.length})
      </h3>

      <div className="student-list">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            age={student.age}
            course={student.course}
          />
        ))}
      </div>

    </div>
  );
}

export default App;
