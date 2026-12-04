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

export function GreetingBox () {
  const [gta , setGta] = useState("Hello Guest");
  return (
    <div>
    <h2>{gta}</h2>
    <button onClick={() => setGta("Welcome Admin!👑")} >Login as Admin</button>
    </div>
  )
}

export function ColorChanger () {
  const [color , setColor] = useState("White");
  return (
    <>
    <h2 style={{color : color}} >My favorite color is {color}</h2>
    <button onClick={()=> setColor("Red")}>Red</button>
    <button onClick={()=> setColor("Blue")}>Blue</button>
    <button onClick={()=> setColor("Green")}>Green</button>
    </>
  )
}

export function FixedCounter () {
  const [count , setCount] = useState(0);
  function handleTripleClick() {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  }
  function handleTripleClickMNS() {
    setCount(prev => prev - 1);
    setCount(prev => prev - 1);
    setCount(prev => prev - 1);
  }
  return (
    <div>
      <h2>Count : {count}</h2>
      <button onClick={handleTripleClick}>Add 3 Points</button>
      <button onClick={handleTripleClickMNS}>Remove 3 Points</button>
    </div>
  )
}

// level 1
export function DoubleCounter () {
  const [count , setCount] = useState(1);
  function DoublePLS () {
    setCount (perv => perv + perv);
    // setCount (perv => perv + perv);
  }
  return (
    <>
    <h2>Counter: {count}</h2>
    <button onClick={DoublePLS}>Double it</button>
    </>
  )
}

export function AgeCounter () {
  const [age , setAge] = useState(18);

  const teelSaal = () => {
    setAge(prevAge => prevAge + 1)
    setAge(prevAge => prevAge + 1)
    setAge(prevAge => prevAge + 1)
  }
  const backTime = () => {
    setAge(prevAge => prevAge -1)
    setAge(prevAge => prevAge -1)
    setAge(prevAge => prevAge -1)
    setAge(prevAge => prevAge -1)
    setAge(prevAge => prevAge -1)
  }
  return (
    <>
    <h2>Age: {age}</h2>
    <button onClick={teelSaal}>Celebrate Birthday</button>
    <button onClick={backTime}>Time Travel Back</button>
    </>
  )
}

export function ToggleTheme () {
  const [isDarkMode , setIsDarkMode] = useState(false);
  return (
    <div style={{backgroundColor: isDarkMode ? "white" : "gray" , width :"100px" , height: "100px" , margin : " 20px auto" , display: "flex" , justifyContent: "center" , alignItems: "center"}}>
      <button onClick={() => setIsDarkMode(prevMode => !prevMode)}
        style={{ height: "20px"}}
        >change color</button>
    </div>
  )
}