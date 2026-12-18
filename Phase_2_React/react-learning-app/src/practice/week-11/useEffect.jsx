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

export function Welcome () {
  useEffect(() => {
    console.log("Welcom Component Rendered")
  })
  return (
    <h1>Welcome</h1>
  )
}

export function AppMessage () {
  const [count , setCount] = useState(0);
  useEffect(() => {
    console.log("Component Mounted")
  } , []);
  return(
    <div>
    <h1>{count}</h1>
    <button onClick={() => setCount(prev => prev + 1)}>Plus 1</button>
    </div>
  )
}

export function UserTracker () {
  const [name , setName] = useState("");

  useEffect(() => {
    console.log(`Name Updated: ${name}`);
  } , [name]);

  return (
    <div>
      <input type="text" value={name} name="name" placeholder="Enter your name" onChange={(e) => setName(e.target.value)} />
      <h3>{name}</h3>
    </div>
  )
}

export function UserProfile () {
  const [name , setName] = useState("");
  const [age , setAge] = useState(0);

  useEffect(() => {
    console.log(`Name: ${name} , Age: ${age}`);
  } , [name , age]);

  return(
    <div>
      <input type="text" value={name} name="name" placeholder="Enter Name" onChange={(e) => setName(e.target.value)} />
      <input type="number" value={age} name="Age" placeholder="Enter Age" onChange={(e) => setAge(e.target.value)} />
      <h3>Your Name: {name} , Your Age : {age}</h3>
    </div>
  ) 
}

export function CounterTracker () {
  const [count , setCount] = useState(0);

  useEffect(() => {
    console.log(count);
  }, [count])

  return(
    <div>
    <h1>Tera Number hai {count} ye lala ❤️</h1>
    <button onClick={() => setCount(prev => prev + 1)}>Increase</button>
    <button onClick={() => setCount(prev => prev - 1)}>Decrease</button>
    </div>
  )
}

// -------------------Dependencies---------------------

function Counters () {
  const [count , setCount] = useState(0);

  useEffect(() => {
    console.log("Effect executed");
  }, [count]);

  return (
    <button onClick={() => setCount(0)}>
      Set Zero
    </button>
  );
}

export function TemperatureTracker () {
  const [temp , setTemp] = useState(25);
  useEffect(() => {
    console.log(`Current Temperature : ${temp}`);
  } , [temp])

  return(
    <div>
      <h2>{temp}</h2>
      <button onClick={() => setTemp(prev => prev + 1)}>Increase</button>
      <button onClick={() => setTemp(prev => prev - 1)}>Decrease</button>
      <button onClick={() => setTemp(25)}>Reset</button>
    </div>
  )
}

export function ShoppingTracker () {
  const [data , setData] = useState({
    item : "Laptop",
    price : 50000
  })

  useEffect(() => {
    console.log(`Item : ${data.item} , Price : ${data.price}`);
  } , [data.item , data.price]);


    function handleChange(e){
    const {name , value} = e.target;
    
    setData((prevData) => ({
      ...prevData , [name] : value
    }))
  }

  return(
    <div>
      <h3>{data.item} , {data.price}</h3>
      <input type="text"  value={data.item} placeholder="Enter Item" name="item" onChange={handleChange}/>
      
      <input type="number"  value={data.price} placeholder="Enter Amount" name="price" onChange={handleChange}/>

      <button onClick={() => setData(prevData => ({
        ...prevData,
        price: 60000
      }))}>Set Price 60000</button>
    </div>
  )
}

export function LoginTracker () {
  const [username , setUsername] = useState("Guest");
  const [isLoggedIn , setIsLoggedIn] = useState(false);

  useEffect(() => {
    if(isLoggedIn){
      console.log("Welcome  " + username);
    }
    else{
      console.log("User is logged out");
    }
  }, [username , isLoggedIn])

  return (
    <div>
      <input type="text" value={username} placeholder="Enter Username" onChange={(e) => setUsername(e.target.value)}/>

      <button onClick={() => setIsLoggedIn(isLoggedIn === false ? true : false)}>logIn</button>
    </div>
  )
}