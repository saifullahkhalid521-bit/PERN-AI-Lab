import { useState } from "react";


export function MyForm () {

  function handleSubmit (event) {

    event.preventDefault();
    console.log("Form Submitted!");

  }
  return (
    <form  onSubmit={handleSubmit}>
      <input type="text" />

      <button type="submit"> Submit </button>

    </form>
  )
}

export function FormOne () {

  const [name , setName] = useState("");

  function handleChange(e){
    e.preventDefault();
    console.log( name );
  }
  return (
    <form onSubmit={handleChange}>
      <input type="text"  value={name} onChange = {(e) => setName(e.target.value)} />
      <h3>{name}</h3>
      <button type="button" onClick={() => setName("")}>Reset</button>
      <button type="submit">submit</button>
    </form>
  )
}

export function NameSubmit () {
  const [name , setName] = useState("");

  function handleSubmit (e) {
    e.preventDefault();
    console.log(name);
  }

  return(
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <h3>{name}</h3>
      <button type="button" onClick = {() => setName("")}>Reset</button>
      <button type="submit">Submit</button>
    </form>
  )
}

// level 1
// Q1
export function EmailSubmission (){
  const [email , setEmail] = useState("");

  function handleSubmit (e) {
    e.preventDefault();
    console.log(email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

      {email.includes("@") && email.length > 0 ? <h4 style={{color:"green"}}>{email}</h4> : !email.includes("@") && email.length > 0 ? <h4 style={{color: "orange"}}>{email} : not a valid email</h4> : <h4>Enter your email</h4> }

      <button type="button" onClick={()=> setEmail("")}>Reset</button>
      <button type="submit">Submit</button>
    </form>
  )
}

// Q2

export function AgeSubmission () {
  const [age , setAge] = useState("");

  function handlesubmit (e) {
    e.preventDefault();
    console.log("Age:" + age);
  }

  return(
    <form onSubmit={handlesubmit}>
      <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
      <h4>your age is : {age}</h4>
      <button type="button" onClick={() => setAge("")}>Reset</button>
      <button type="submit">Submit</button>
    </form>
  )
}
