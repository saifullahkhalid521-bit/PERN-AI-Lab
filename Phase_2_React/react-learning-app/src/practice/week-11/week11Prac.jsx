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

//Dependency Array Practice

export function NoDependencyTracker () {
  const [count , setCount] = useState(0);

  useEffect(() => {
    console.log(`Component Rendered`);
  })

  return(
    <div>
      <h3>{count}</h3>
      <button onClick={() => setCount(prev => prev + 1)}> Increase by 1</button>
    </div>
  )
}


export function MountTracker () {
  const [name , setName] = useState("Guest");

  useEffect(() => {
    console.log("Component Mounted");
  } , []);

  return (
    <div>
      <h3>Name : {name}</h3>
      <input type="text" name="name" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)} />
    </div>
  )
}

export function UserProfileTrackerPR () {
  const [name , setName] = useState("Guest");
  const [age , setAge] = useState(18);

  useEffect(() => {
    console.log(`Name : ${name} & Age : ${age}`)
  }, [name , age]);

  return (
    <div>
      <h3>Welcome : {name} Your age is : {age}</h3>
      <input type="text" value={name} placeholder="Enter Name" name="name" onChange={(e) => setName(e.target.value)}/>
      <button onClick={() => setAge(prev => prev + 1)}>Increase age by 1</button>
    </div>
  )
}

//Cleanup Practice

export function TimerCleanupPR () {
  const [seconds , setSeconds] = useState(0);

  useEffect(() => {
    console.log("Timer Started");

    const timerId = setInterval(() => {
      setSeconds(prev => prev + 1);
    } , 1000);

    return () => {
      console.log("Timer Cleaned up");
      clearInterval(timerId);
    }
  }, []);

  return (
    <div>
      <h3>Timer running for : {seconds} seconds</h3>
    </div>
  )
}

export function UserActivityTracker () {
  const [name , setName] = useState("Guest");
  const [count , setCount] = useState(0);
  const [status , setStatus] = useState("Offline");

  useEffect(() => {
    console.log("Component Rendered");
  });

  useEffect(() => {
    console.log("Activity Tracker Started");
  }, []);

  useEffect(() => {
    console.log(`Name is ${name} with Status : ${status}`)
  }, [name , status]);

  return (
    <div>
      <h3>User name : {name} , status : {status} , No. count {count}</h3>
      <input type="text" value={name} placeholder="Enter Name" name="name" onChange={(e) => setName(e.target.value)}/>

      <button style={{backgroundColor:"blue"}} onClick={() => setCount(prev => prev + 1)}> Count +1</button>

      <button onClick={() => setStatus(prev => prev === "Offline" ? "Online" : "Offline")}>Change Status</button>
    </div>
  )
}

// Event Listener Cleanup Practice

export function WindowSizeTrackerPR () {
  const [width , setWidth] = useState(window.innerWidth);

  useEffect(() => {
    console.log("Window resize listener attached");

    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener("resize" , handleResize);

    return () => {
      console.log("Window resize listener removed");
      window.removeEventListener("resize" , handleResize);
    }
  }, []);

  return (
    <div>
      <h3>Window Width : {width}px</h3>
      <p>Resize the browser window to see the width update</p>
    </div>
  )
}
export function ToggleSwitchPR() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    console.log(`Toggle is ${on}`);
  }, [on]);

  return (
    <div>
      <h3>Toggle is {on ? "On" : "Off"}</h3>
      <button onClick={() => setOn(prev => !prev)}>Toggle</button>
    </div>
  );
}


export function ThemeTogglePR () {
  const [theme , setTheme] = useState("light");

  useEffect(() => {
    console.log(`Theme set to ${theme}`)
  } , [theme]);

  return (
    <div>
      <h3>Theme is {theme}</h3>
      <button onClick={() => setTheme(prev => prev === "light" ? "dark" : "light")}>Toggle Theme</button>
    </div>
  )
}
