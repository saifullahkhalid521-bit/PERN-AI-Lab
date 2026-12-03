import { useState } from "react";

export function Counter() {
  const [count , setCount] = useState(0);
  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1 )}> 
        Increase
      </button>

      <button onClick={() => setCount(count - 1  )}>
        Decrease
      </button>
    </div>
  )
}



export function Counter2 () {
  const [count1 , setCount1] = useState(0);
  return (
    <div>
      <h1> Count no is : {count1} </h1>
      <button onClick={ () => setCount1(count1 + 1) } >Increase</button>
      <button onClick={ () => setCount1(count1 - 1) } >Decrease</button>
      <button onClick={ () => setCount1(0) } >Reset</button>
    </div>
  )
}

export function SecretMessage () {
  const [isVisible , setIsVisible] = useState(false);
  return (
    <div>
    <button onClick={() => setIsVisible(!isVisible)}>
    {isVisible ? "Hide Message" : "Show Message"} 
    </button>
    {isVisible && <p>I am learning React!</p> }
    </div>
  )
}