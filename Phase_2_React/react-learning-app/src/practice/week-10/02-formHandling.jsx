import { useState } from "react";

export function NameInput () {
  const [name , setName] = useState("");

  return (
    <div>
    <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
    <h2>Hello , {name} !</h2>
    <button onClick={() => setName("")}>Clear</button>
    </div>
  )
}