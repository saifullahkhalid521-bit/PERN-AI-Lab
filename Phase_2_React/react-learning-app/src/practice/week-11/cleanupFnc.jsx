import { useState , useEffect } from "react";

export function Parent() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        Toggle Child
      </button>

      {show && <Child />}
    </div>
  );
}

function Child() {
  return <h2>Hello from Child!</h2>;
}


export function Parent1() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        Toggle Child1
      </button>

      {show && <Child1 />}
    </div>
  );
}

function Child1() {
  useEffect(() => {

    console.log("Timer Started");

    const timer = setInterval(() => {
      console.log("Timer Running");
    } , 1000);

    return () => {
      console.log("Child Unmounted - Cleanup Executed");
      clearInterval(timer);
    };
  }, []);

  return <h2>Hello from Child1!</h2>;
}

export function MouseTracker () {
  const [show , setShow] = useState(true);
  

  return (<div>
    <button onClick={() => setShow(!show)}>
      Toggle Child Mouse
    </button>

    {show && <Mousechild/>}
  </div>
  );
}

function Mousechild () {
  useEffect(() => {

    function handleTrac() {
      console.log("Mouse is Moving");
    }

    window.addEventListener("mousemove" , handleTrac);

    return () => {
      window.removeEventListener("mousemove" , handleTrac);
      console.log("Mouse Tracking Stoped");
    };

  }, []);
  return <h2>Mouse Tracker</h2>
}

export function Timer () {
  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Timer Running");
    },1000);

    return () => {
      clearInterval(timer);
      console.log("Timer Stopped");
    }
  } , [])

  return (
    <h2>Timer Component</h2>
  );
}

export function TimeoutTracker () {
  useEffect(() => {
    const timeout = setTimeout(() => {
      console.log("Hello React! after 5 secound.");
    }, 5000);

    return () => {
      clearTimeout(timeout);
      console.log("Timeout Cancelled");
    }
  } , [])

  return (
    <h2>TimeOut Tracker</h2>
  )
}

export function ScrollTracker () {
  
  useEffect(() => {

    function handleScroll () {
      console.log('Page Scrolled!');
    }

    window.addEventListener('scroll' , handleScroll);

    return () => {
      window.removeEventListener('scroll' , handleScroll);
    }
  } , []);

  return (
    <h2>Scroll Tracker</h2>
  )
}

export function NameTracker () {
  const [name , setName] = useState("Guest");

  useEffect(() => {
    console.log(name);

    return () => {
      console.log("Previous name cleanup");
    }
  } , [name]);

  return (
    <div>
      <input type="text" value={name} name="name" placeholder="Enter name" onChange={(e) => setName(e.target.value)} />
      <h2>{name}</h2>
    </div>
  )
}

export function ParentCom () {
  const [show , setShow] = useState(true);

  return (
    <>
    <button onClick={() => setShow(!show)}>show ChildCompo</button>
    {show && <ChildCom/> }
    </>
  )
}

function ChildCom () {

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Child Timer Running");
    }, 1000)

    return () => {
      clearInterval(timer);
      console.log('Child Timer Stopped');
    }
  }, [])
   
  return (
    <h2>Child Component</h2>
  )
}