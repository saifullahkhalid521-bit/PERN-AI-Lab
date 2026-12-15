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
