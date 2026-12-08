import { useState } from "react";

export function LightSwitch () {
  const [isOn , setIsOn] = useState(false);

  return (
    <div>
      <h2>Light is {isOn ? "ON" : "OFF"}</h2>
      <button onClick={() => setIsOn(prev => !prev)}>
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  )
}

export function PasswordStrengthMeter () {
  const [password , setPassword] = useState("");

  const strength =
    password.length === 0 ? "Type something" :
    password.length < 5 ? "Weak" :
    password.length < 10 ? "Medium" : "Strong";

  const strengthColor =
    strength === "Weak" ? "red" :
    strength === "Medium" ? "orange" :
    strength === "Strong" ? "green" : "gray";

  return (
    <div>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter password"
      />
      <p style={{ color: strengthColor }}>{strength}</p>
      <button onClick={() => setPassword("")}>Clear</button>
    </div>
  )
}

export function NotesList () {
  const [notes , setNotes] = useState([]);
  const [newNote , setNewNote] = useState("");

  function addNote () {
    if (newNote.trim() === "") return;
    setNotes(prevNotes => [...prevNotes, newNote]);
    setNewNote("");
  }

  function deleteNote (indexToRemove) {
    setNotes(prevNotes => prevNotes.filter((note , index) => index !== indexToRemove));
  }

  return (
    <div>
      <input
        type="text"
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
        placeholder="Write a note"
      />
      <button onClick={addNote}>Add Note</button>

      <p>Total notes: {notes.length}</p>
      <ul>
        {notes.map((note , index) => (
          <li key={index}>
            {note}
            <button onClick={() => deleteNote(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
