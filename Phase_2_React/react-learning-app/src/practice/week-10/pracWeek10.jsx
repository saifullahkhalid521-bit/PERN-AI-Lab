import { useState } from "react";

export function LightSwitch () {
  const [isOn , setIsOn] = useState(false);

  return (
    <div>
      <h2>Light is {isOn ? "ON" : "OFF"}</h2>
      <button onClick={() => setIsOn(prev => !prev)}>
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  )
}
