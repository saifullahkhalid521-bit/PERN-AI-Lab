import { useState , useEffect } from "react";

export function CounterTrackerPR () {
  const [count , setCount] = useState(0);

  useEffect(() => {
    console.log(`Current count ${count}`)
  } , [count]);

  return (
    <div>
      <h3>Number of Count: {count}</h3>
      <button onClick={() => setCount(prev => prev + 1)}>Increase by One</button>
    </div>
  )
}


export function NameTrackerPR () {
  const [name , setName] = useState("Guest");

  useEffect(() => {
    console.log(`Welcome ${name}`)
  }, [name]);

  return(
    <div>
      <h3>{name}</h3>
      <input type="text" value={name} placeholder="Enter Name" name="name" onChange={(e) => setName(e.target.value)} />
    </div>
  )
}


export function ColorChangerPR () {
  const [color , setColor] = useState("red");

  useEffect(() => {
    console.log(`Your colour is ${color}`);
  } , [color]);

  return (
      <button style={{backgroundColor:color , color : "white" , border: "none"}} onClick={() => color === "red" ? setColor("blue") : setColor("red")}>Change BG colour</button>
  )

}