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

// Q3
export function ContactForm () {
  const [formData , setFormData] = useState({
    name: "",
    email:"",
    message:""
  })

  function handleSubmit (e) {
    e.preventDefault();
    console.log(formData);
  }

  function handleChange (e) {
    const {name , value} = e.target;

    setFormData((prevData) => ({
      ...prevData , [name] : value
    }))
  }


  return (
    <form onSubmit={handleSubmit}>

    <input type="text" value={formData.name}  name="name" onChange={handleChange} />
   
    <input type="email" value={formData.email}  name="email" onChange={handleChange} />

    <input type="text" value={formData.message} name="message"  onChange={handleChange} />

    <h4>name:{formData.name}</h4>
    
    {formData.email.includes("@") && formData.email.length > 0 ? <h4 style={{color:"green"}}>{formData.email}</h4> : !formData.email.includes("@") && formData.email.length > 0 ? <h4 style={{color: "orange"}}>{formData.email} : not a valid email</h4> : <h4>Enter your email</h4> }


    <h5>Msg: {formData.message}</h5>

    <button type="button" onClick={() => setFormData({name: "" , email: "" , message: ""})}>Reset</button>

    <button type="submit">Submit</button>

    </form>
  )
}

// medium
// Q1

export function RegistrationForm () {
  const [formData , setFormData] = useState({
    fullName : "",
    Email : "", 
    password : ""
  })

  function handleSubmit(e) {
    e.preventDefault()
    console.log(formData);
  }

  function handleChange(e){
    const {name , value} = e.target;
    
    setFormData((prevData) => ({
      ...prevData , [name] : value
    }))
  }

  return (
    <form onSubmit={handleSubmit}>

      <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" />

      <h3>{formData.fullName}</h3>
      
      <input type="email" name="Email" value={formData.Email} onChange={handleChange} placeholder="Email" />

      {formData.Email.length > 0 && formData.Email.includes("@") ? <h3>your email : {formData.Email}</h3> : formData.Email.length > 0 && !formData.Email.includes("@") ? <h3>Invalid email</h3> : <h3>Enter your email</h3> }

      <input type="password" name="password" value={formData.password} onChange={handleChange}  placeholder="Password"/>

      {formData.password.length < 6 ? <h3>Enter password longer then 6 digits</h3> : <h3>password is : {formData.password}</h3> }

      <button type="submit" onClick={() => setFormData({fullName: "" , Email: "" , password: ""})} >Submit</button>

    </form>
  )
}

// Q2
export function TodoForm() {
  const [title , setTitle] = useState("");

  const [todos ,setTodos] = useState([]);

  function handleSubmit (e) {
    e.preventDefault();

    const newTodo = {
      id: Date.now(),
      title: title
    };

    setTodos((prevTodos) => [...prevTodos , newTodo]);

    setTitle("");
  }

  function handleDelete(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  return (
    <div>
      <h2>Todo App</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter your todo"  value={title}
        onChange={(e) => setTitle(e.target.value)} />

        <button type="submit">Add Todo</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}

            <button onClick={() => handleDelete(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}