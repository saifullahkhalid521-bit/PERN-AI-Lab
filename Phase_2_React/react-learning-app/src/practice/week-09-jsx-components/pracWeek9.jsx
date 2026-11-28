import { useState } from "react";

export function Heading ({text , size}) {
  return (
    <>
    <h1 style={{fontSize:size}}>{text}</h1>
    </>
  );
}

export function Avatar ({imageUrl , name}) {
  return (
    <>
    <img src= {imageUrl} alt= {name} style={{borderRadius: "50%" , width: "200px", height: "200px" , borderRadius: "50%", objectFit: "cover",}} />
    <p>{name}</p>
    </>
  );
}

export function Badge({ label, color = "gray" }) {
  return (
    <span
      style={{
        backgroundColor: color,
        padding: "4px 10px",
        borderRadius: "4px",
        color: "#fff",
      }}
    >
      {label}
    </span>
  );
}

export function DetailCard({ title, description }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "8px", margin: "10px" }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export function DaysList({ days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "16px", borderRadius: "8px", margin: "10px" }}>
      <h3>Days of the Week</h3>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {days.map((day, index) => (
          <li key={index} style={{ padding: "6px 0", borderBottom: "1px solid #eee" }}>
            {day}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ margin: "10px", padding: "10px", border: "1px solid #ddd" }}>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

export function ColorBoxes() {
  const colors = [
    { name: "Red", color: "red" },
    { name: "Green", color: "green" },
    { name: "Blue", color: "blue" }
  ];
  return (
    <div style={{ margin: "10px", padding: "10px", border: "1px solid #ddd" }}>
      <h3>Color Boxes</h3>
      <div style={{ display: "flex", gap: "10px" }}>
        {colors.map((c, i) => (
          <div key={i} style={{ width: "60px", height: "60px", backgroundColor: c.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
            {c.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductTag ({productName , price}) {
  return (
    <div style={{border : "1px solid pink" , padding: "10px"}}>
      <h3>{productName}</h3>
      <p>Price: ₹ {price}</p>
    </div>
  );
}


export function FruitList () {
  const fruits = ["Apple" , "Banana" , "Mango" , "Orange"];
  return (
    <div>
      {fruits.map((fruit , index) => (
        <ul key={index}>
          <li> {fruit}</li>
        </ul>
      ))}
    </div>
  );
}


export function StudentCard ({name , course}) {
  return (
    <div style={{border: "1px solid white"}}>
      <h3>{name}</h3>
      <p>{course}</p>
    </div>
  )
}

export function StudentList () {
  const students = [
    {id: 1 ,name: "Saif" , course: "React"},
    {id: 2 ,name: "Khalid" , course: "Node.js"},
    {id: 3 ,name: "Robot" , course: "AI"}
  ];

  return (
    <div>
      {students.map((student) => (
        <StudentCard key={student.id} name = {student.name} course = {student.course}/>
      ))}
    </div>
  )
}

const students1 = [
    {id: 1 ,name: "Saif" , course: "React"},
    {id: 2 ,name: "Khalid" , course: "Node.js"},
    {id: 3 ,name: "Robot" , course: "AI"}
  ];

export function Maping () {
  return (
    <div>
      {students1.map((student) => (
        <div key={student.id} style={{border: "1px solid green" , padding: "10px"}}>
          <h2>{student.name}</h2>
          <h3>{student.course}</h3>
        </div>
      ))}
    </div>
  )
}

export function Notification({ message, type = "info" }) {
  const colors = {
    info: "#3b82f6",
    success: "#22c55e",
    warning: "#f59e0b",
    error: "#ef4444"
  };
  return (
    <div style={{
      backgroundColor: colors[type] || colors.info,
      color: "#fff",
      padding: "12px 16px",
      borderRadius: "6px",
      margin: "10px 0",
      display: "flex",
      alignItems: "center",
      gap: "10px"
    }}>
      <span>{message}</span>
    </div>
  );
}

export function ProgressBar({ value = 0, max = 100, color = "#3b82f6", height = 8, showLabel = true }) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  return (
    <div style={{ width: "100%", margin: "10px 0" }}>
      {showLabel && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
          <span>Progress</span>
          <span>{percentage.toFixed(0)}%</span>
        </div>
      )}
      <div style={{
        width: "100%",
        height: `${height}px`,
        backgroundColor: "#e5e7eb",
        borderRadius: `${height / 2}px`,
        overflow: "hidden"
      }}>
        <div style={{
          width: `${percentage}%`,
          height: "100%",
          backgroundColor: color,
          borderRadius: `${height / 2}px`,
          transition: "width 0.3s ease"
        }} />
      </div>
    </div>
  );
}