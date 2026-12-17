

import StudentCard from "./StudentCrad";
export default function App() {

  const students = [
    { id: 1, name: "Ahmed", age: 22, course: "Full Stack", score: 85 },
    { id: 2, name: "Sara", age: 21, course: "Frontend", score: 92 },
    { id: 3, name: "Youssef", age: 23, course: "Backend", score: 45 },
    { id: 4, name: "Salma", age: 20, course: "Frontend", score: 50 },
  ];

  return (
    <div>
      <h1>liste des etudiants</h1>

      {students.map(student =>(
        <StudentCard
          key={student.id}
          name={student.name}
          age={student.age}
          course={student.course}
          score={student.score}
        />
      ))}
    </div>
  )
  
  
}