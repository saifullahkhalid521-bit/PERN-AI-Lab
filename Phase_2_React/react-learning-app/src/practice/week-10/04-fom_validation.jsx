import { useState } from "react";

export function RegistrationFormValidation () {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error , setError] = useState({});

  function handleChange(e) {
    const {name , value} = e.target ;

    setFormData((preData) => ({
      ...preData , [name] : value
    }));
  }

  function validateForm() {
    const newErrors = {};

    if(!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if(!formData.email.trim()) {
      newErrors.email = "Email is required";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is requared";
    }
    else if (formData.password.length < 8) {
      newErrors.password ="Minimum 8 charecters required";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your Password";
    }
    else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();

    setError(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Registration Successful!");

      console.log(formData);
    }
  }

  return(
    <form onSubmit={handleSubmit}>

    <h2>Registration Form</h2>

    <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} />
    {error.name && <p>{error.name}</p>}

    <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
    {error.email && <p>{error.email}</p>}

    <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter password" />
    {error.password && <p>{error.password} </p> }

    <input type="password" name="confirmPassword" value={formData.confirmPassword} placeholder="Confirm password" onChange={handleChange} />
    {error.confirmPassword && <p>{error.confirmPassword} </p> }

    <button type="submit">Register</button>

    </form>
  )
}


export function ValidatedLogin () {

  const [formData , setFormData] = useState({
    email: "",
    password: "",
  })

  const [error , setError] = useState({});

  function handleChange(e) {
    const {name , value} = e.target;

    setFormData((prevData) => ({
      ...prevData , [name] : value
    }))
  }

  function validateForm() {
    const newErrors = {};
    if(!formData.email.trim()) {
      newErrors.email = "Email is required";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if(!formData.password) {
      newErrors.password = "Enter password";
    }
    else if(formData.password.length < 8) {
      newErrors.password = "password should be grater then 8 charecter";
    }

    return newErrors; 
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();

    setError(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Longin Successful!");

      console.log(formData);
    }
  }

  return(
    <form onSubmit={handleSubmit}>

      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
      {error.email && <p>{error.email}</p> }

      <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your Password" />
      {error.password && <p>{error.password}</p> }

      <button type="submit">Login</button>
    </form>
  )
}

export function SimpleAgeCheck () {
  const [age , setAge] = useState("");
  const [error , setError] = useState("");

  function validateForm(){
    if(!age.trim()){
      return ("Age is required!");
    }
    else if (age < 18){
      return ("You must be 18 or older.");
    }
    return "";
  }

  function handleSubmit (e) {
    e.preventDefault();

    const errorValidate = validateForm();

    setError(errorValidate);

    if(!errorValidate){
      alert("Age verified successfully!");
    }
    console.log(age);
  }
  return (
    <form onSubmit={handleSubmit}>

      <input type="number" 
      name="age" 
      value={age} 
      placeholder="Enter your age!" 
      onChange={(e) => setAge(e.target.value)} />

      {error && <p>{error}</p>}

      <button type="submit">Varify</button>

    </form>
  )
}


export function UsernameCheck () {
  const [username , setUsername] = useState("");
  const [error , setError] = useState("");

  function validateForm () {
    if(!username.trim()){
      return ("Username cannot be empty.");
    }
    else if (username.length < 4) {
      return ("Username must be at least 4 characters");
    }
    else if (username.includes(" ")){
      return ("Empty space are not allowed");
    }
    return "" ;
  }

  function handleSubmit (e) {
    e.preventDefault();
    
    const errvalidation = validateForm();
    setError(errvalidation);

    if(!errvalidation) {
      alert("Username is valid!");
    }
    console.log(username);
  }

  return(
    <form onSubmit={handleSubmit}>
      <input type="text" name="username" value={username} placeholder="Enter username!" onChange={(e) => setUsername(e.target.value)} />
      {error && <p>{error}</p>}

      <button type="submit">Varify</button>
    </form>
  )
}

export function PasswordMatch () {
  const [formData , setFormData] = useState({
    password: "",
    confirmPassword: ""
  })

  const [error , setError] = useState({});

  function validateForm () {
    const newErr = {};

    if (!formData.password){
      newErr.password = "Enter password!";
    }
    else if (formData.password.length < 6){
      newErr.password = "Password must be at least 6 characters";
    }

    if(!formData.confirmPassword) {
      newErr.confirmPassword = "Confirm password!";
    }
    else if(formData.confirmPassword !== formData.password) {
      newErr.confirmPassword = "Passwords do not match!"
    }

    return newErr ;
  }

  function handleChange(e) {
    const {name , value} = e.target;

    setFormData((perData) => ({
      ...perData , [name] : value
    }))
  }

  function handleSubmit (e) {
    e.preventDefault();

    const errorValidate = validateForm();
    setError(errorValidate);

    if(Object.keys(errorValidate).length === 0){
      alert("Passwords matched? Signup successful.");
    }
    console.log(formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="password" name="password" value={formData.password} placeholder="enter password" onChange={handleChange} />
      {error.password && <p style={{ color: "red" }}>{error.password}</p> }

      <input type="password" name="confirmPassword" value={formData.confirmPassword} placeholder="Confirm password" onChange={handleChange} />
      {error.confirmPassword && <p style={{ color: "red" }}>{error.confirmPassword}</p> }

      <button type="submit">Submit</button>
    </form>
  )
}