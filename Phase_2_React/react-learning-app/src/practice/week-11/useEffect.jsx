import { useState, useEffect } from "react";

// A counter that auto-increments every second using useEffect
export function AutoCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h1>Auto Counter: {count}</h1>
      <p>This counter increases by 1 every second.</p>
    </div>
  );
}

// Updates the document title whenever the name changes, using useEffect
export function TitleChanger() {
  const [name, setName] = useState("Guest");

  useEffect(() => {
    document.title = `Hello, ${name}!`;
  }, [name]);

  return (
    <div>
      <h1>Title Changer</h1>
      <p>Current name: {name}</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name..."
      />
      <p>The browser tab title updates as you type.</p>
    </div>
  );
}

export function Counter2() {
  const [count , setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  } , [count]);

  return (
    <div>
      <h2>Count : {count}</h2>

      <button onClick={() => setCount( count + 1)}>Increase</button>
    </div>
  )
}