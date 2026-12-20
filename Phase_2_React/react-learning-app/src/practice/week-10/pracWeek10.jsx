import { useState } from "react";

// Component 1: Contact Form with form submission
export function ContactForm () {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit (e) {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim() && formData.message.trim()) {
      setSubmitted(true);
      console.log("Form submitted:", formData);
    }
  }

  return (
    <div>
      <h3>Contact Form</h3>
      {submitted && <p style={{ color: "green" }}>Message sent successfully!</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div>
          <label>Message:</label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
          />
        </div>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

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
    setNotes(prevNotes => prevNotes.filter((_, index) => index !== indexToRemove));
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

export function CharacterCounter () {
  const MAX_CHARS = 100;
  const [text , setText] = useState("");

  const remaining = MAX_CHARS - text.length;

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
        placeholder="Write something"
        rows={3}
      />
      <p>{text.length} / {MAX_CHARS} characters</p>
      <p>{remaining === 0 ? "Limit reached" : `${remaining} remaining`}</p>
      <button onClick={() => setText("")}>Clear</button>
    </div>
  )
}

// Component 3: Counter form with useState and form submission
export function CounterForm () {
  const [count, setCount] = useState(0);

  function handleIncrement () {
    setCount(prev => prev + 1);
  }

  function handleDecrement () {
    setCount(prev => prev - 1);
  }

  function handleSubmit (e) {
    e.preventDefault();
    alert(`Current counter value: ${count}`);
  }

  return (
    <div>
      <h3>Counter</h3>
      <p>Count: {count}</p>
      <form onSubmit={handleSubmit}>
        <button type="button" onClick={handleDecrement}>-</button>
        <button type="button" onClick={handleIncrement}>+</button>
        <button type="submit">Submit Count</button>
      </form>
    </div>
  );
}

export function TabMenu () {
  const tabs = ["Home", "Profile", "Settings"];
  const [activeTab , setActiveTab] = useState("Home");

  return (
    <div>
      <div>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ fontWeight: tab === activeTab ? "bold" : "normal" }}
          >
            {tab}
          </button>
        ))}
      </div>
      <p>You are on: {activeTab}</p>
    </div>
  )
}

export function VisibilityToggle () {
  const [isVisible , setIsVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setIsVisible(prev => !prev)}>
        {isVisible ? "Hide" : "Show"}
      </button>
      {isVisible && <p>Secret message: React is fun!</p>}
    </div>
  )
}

// Component 2: Sign-in form with useState and form submission
export function SignInForm () {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit (e) {
    e.preventDefault();
    if (username.trim().length < 3) {
      setError("Username must be at least 3 characters");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setError("");
    console.log("Signed in:", username);
    alert(`Welcome back, ${username}!`);
    setUsername("");
    setPassword("");
  }

  return (
    <div>
      <h3>Sign In</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export function SearchFilter () {
  const languages = ["JavaScript", "Python", "Rust", "Go", "TypeScript"];
  const [query , setQuery] = useState("");

  const results = languages.filter((language) =>
    language.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a language"
      />
      <p>Found: {results.length}</p>
      <ul>
        {results.map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
    </div>
  )
}

// Component 1: Temperature Converter with controlled number input
export function TempConverter () {
  const [celsius, setCelsius] = useState("");

  const fahrenheit = celsius === "" ? "" : (parseFloat(celsius) * 9 / 5 + 32).toFixed(1);

  return (
    <div>
      <h3>Temperature Converter</h3>
      <input
        type="number"
        value={celsius}
        onChange={(e) => setCelsius(e.target.value)}
        placeholder="Celsius"
      />
      <p>Fahrenheit: {fahrenheit}</p>
    </div>
  );
}

// Component 2: Star Rating with useState
export function StarRating () {
  const [rating, setRating] = useState(0);

  return (
    <div>
      <h3>Star Rating</h3>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => setRating(star)}
          style={{ color: star <= rating ? "gold" : "gray" }}
        >
          ★
        </button>
      ))}
      <p>You rated: {rating} / 5</p>
    </div>
  );
}

// Component 3: Color Picker with select and reset button
export function ColorPicker () {
  const colors = ["red", "green", "blue", "orange", "purple"];
  const [color, setColor] = useState(colors[0]);

  return (
    <div>
      <h3>Color Picker</h3>
      <select value={color} onChange={(e) => setColor(e.target.value)}>
        {colors.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <p style={{ color }}>Selected: {color}</p>
      <button onClick={() => setColor(colors[0])}>Reset</button>
    </div>
  );
}
