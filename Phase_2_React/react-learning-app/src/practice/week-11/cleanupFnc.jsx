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