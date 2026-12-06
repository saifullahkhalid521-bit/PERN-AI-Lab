import { useState } from "react";

export function NameInput () {
  const [name , setName] = useState("");

  return (
    <div>
    <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
    <h2>Hello , {name} !</h2>
    <button onClick={() => setName("")}>Clear</button>
    </div>
  )
}

export function MultipleInputs () {
  const [firstName , setFirstName] = useState("");
  const [lastName , setLastName] = useState("");
  const [city , setCity] = useState("");

  return (
    <div>
      <input type="text"  value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="first name"/>
      <input type="text"  value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="last name"/>
      <input type="text"  value={city} onChange={(e) => setCity(e.target.value)} placeholder="city"/>

      {(firstName === "" || lastName === "" || city === "") ? 
        <h3 style={{ color: "red" }}>Please fill all the details</h3> 
        : <h3>Full Name: {firstName} {lastName} from {city}</h3>}
    </div>
  )
}

export function ObjectStateForm () {
  const [formData , setFormData] = useState({
    firstName: "",
    lastName : "",
    city : ""
  });

  function handleChange(e) {
    const {name , value} = e.target;

    setFormData((prevData) => ({
      ...prevData, [name]: value
    }));
  }

  return (
    <div>
      <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} />
    </div>
  )
}
