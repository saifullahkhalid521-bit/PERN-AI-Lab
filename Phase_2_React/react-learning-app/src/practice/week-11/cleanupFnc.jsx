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


