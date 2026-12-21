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

// ---------------------------------------------------------------------------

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

// -----------------------------------------------------------------------------------------------------------------------------------------------

// level 2
export function ShoppingCart () {
  const [cartCount , setCartCount] = useState(0);
  function threePluse () {
    setCartCount(prevCart => prevCart + 1)
    setCartCount(prevCart => prevCart + 1)
    setCartCount(prevCart => prevCart + 1)
  }
  function twoMsn () {
    setCartCount (prevCart => (prevCart > 0 ? prevCart -1 : 0))
    setCartCount (prevCart => (prevCart > 0 ? prevCart -1 : 0))
  }
    return (
      <div>
        <h2>Cart item: {cartCount}</h2>
        <button onClick={threePluse}>Add 3 items</button>

        <button onClick={twoMsn} >Remove 2 items</button>
      </div>
    )
}

export function ScoreTracker () {
  const [score , setScore] = useState(0);

  return (
    <div>
      <h2>Score: {score}</h2>
      <button onClick={() => setScore(prev => prev + 10)}>Increase by 10</button>
      <button onClick={() => setScore(0)}>Reset Score</button>
    </div>
  )
}

export function StepCounter () {
  const [count , setCount] = useState(0);
  const [step , setStep] = useState(1);

  return (
    <div>
      <h2>Step Count: {count}</h2>
      <button onClick={() => setCount(prev => prev + step)}>Increase Count</button>
      <button onClick={() => setStep(5)}>Set Step to 5</button>
    </div>
  )
}

export function NotificationBell () {
  const [count , setCount] = useState(0);
  const [isOpen , setIsOpen] = useState(false);

  function btnWork () {
    setCount(prev => prev + 1);
    setIsOpen(prev => !prev);
  }

  return (
    <div>
      {isOpen && count > 0 
      ? <h3>You have {count} messages </h3> 
      :count === 0
      ? <h3>You don't have any notification</h3>
      : <h3>check your notification</h3>
      }
      <button onClick={btnWork}>Notifications</button>
    </div>
  )
}

export function TempConverter () {
  const [celsius , setCelsius] = useState(0);

  return (
    <div>
      <h2>{celsius}°C is equal to {celsius * 9/5 + 32}°F</h2>
      <h3> {celsius >= 40 
      ? "It's too hot!" 
      : celsius <= 0 
      ? "It's freezing!" : "modarate temperature"}
      </h3>
      <button onClick={() => setCelsius(prev => prev - 10)} >-10°C</button>
      <button onClick={() => setCelsius(prev => prev + 10)} >+10°C</button>
    </div>
  )
}


// prac3

export function StepCounter2 () {
  const [count , setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(prev => prev + 1)}>Add 1</button>
      <h2>{count}</h2>
    </div>
  )
}


export  function QuickNote() {
  const [note , setNote] = useState("");
  const [isPinned , setIsPinned] = useState(false);
  return (
    <div>
      <input type="text"  value={note} onChange={(e) => setNote(e.target.value)} />
      {note === "" ? <h2>Enter your note..</h2> : <h2>{note}</h2> }
    </div>
  );
}


// prac4

export function LikeButton () {
  const [likes , setLikes] = useState(0);
  const [isLiked , setIsLiked] = useState(false);

  function handleLike () {
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
    setIsLiked(prev => !prev);
  }

  return (
    <div>
      <button onClick={handleLike}>{isLiked ? "Unlike ❤️" : "Like 🤍"}</button>
      <h2>{likes} likes</h2>
    </div>
  );
}

export function PasswordToggle () {
  const [password , setPassword] = useState("");
  const [showPassword , setShowPassword] = useState(false);

  return (
    <div>
      <input
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter password"
      />
      <button onClick={() => setShowPassword(prev => !prev)}>
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}