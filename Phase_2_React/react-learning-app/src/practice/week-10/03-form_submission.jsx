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