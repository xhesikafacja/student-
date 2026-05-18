import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("https://PORTI-YT-5000/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>School Management System</h1>

      {students.map((student) => (
        <div key={student._id}>
          <h3>{student.name}</h3>
          <p>Class: {student.className}</p>
        </div>
      ))}
    </div>
  );
}

export default App;