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


export function ObjectStateForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    city: ""
  });

  function handleChange(e) {
    const { name, value } = e.target; // Destructuring
    
    setFormData((prevData) => ({
      ...prevData,      // Puraana data safe rakhne ke liye
      [name]: value     // Jo input change hua, uski nayi value daal do
    }));
  }

  return (
    <div>
      {/* Input 1 */}
      <input 
        type="text" 
        name="firstName" 
        placeholder="First Name"
        value={formData.firstName} 
        onChange={handleChange} 
      />

      {/* Input 2 */}
      <input 
        type="text" 
        name="lastName" 
        placeholder="Last Name"
        value={formData.lastName} 
        onChange={handleChange} 
      />

      {/* Input 3 */}
      <input 
        type="text" 
        name="city" 
        placeholder="City"
        value={formData.city} 
        onChange={handleChange} 
      />

      <h3>Live Output: {formData.firstName} {formData.lastName} from {formData.city}</h3>
    </div>
  );
}
// ------------------------------------------------------------------------------------------------------------------------------ 

export function TargerAlert () {
  const [target , setTarget] = useState(0);

  return (
    <div>
      <input type="text" value={target} name="price" onChange={(e) => setTarget(e.target.value)} />
      <h3>{target <= 0 ? "Enter a target price" : "Alert set at " +  target } </h3>
    </div>
  )
}

export function EmailInput () {
  const [email , setEmail] = useState("");
  return (
    <div>
      <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
      {email.includes("@") ? <p style={{color: "green"}}>Typing: {email}</p> : <p style={{color : "red"}}>Invalid Email Format</p> }
      
    </div>
  )
}

export function PasswordChecker () {
  const [password , setPassword] = useState("");
  return (
    <div>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={() => setPassword("")}>Clear</button>
      {password.length === 0 ? <p>Enter password</p> : password.length < 6 ? <p style={{color:"orange"}}> Password is too short!</p> : <p style={{color:"green"}}>Strong password!</p>}
    </div>
  )
}

// ````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````

export function UserProfileForm () {
  const [formInfo , setFormInfo] = useState({
    name: "",
    city: ""
  })

  function handleChange(e) {
    const {name , value} = e.target;

    setFormInfo((prevData) => ({
      ...prevData , 
      [name]: value
    }));
  }

  return (
    <div>
      <input type="text" name="name" value={formInfo.name} onChange={handleChange} placeholder="name" />
      <input type="text" name="city" value={formInfo.city} onChange={handleChange} placeholder="city"/>
      <button  onClick={() => setFormInfo({name: "" , city: ""})}>Clear All</button>
      <h3>Welcome {formInfo.name} from {formInfo.city}</h3>
    </div>
  )
}

export function UserProfile () {
  const [userData , setUserData] = useState({
    name: "",
    age: "",
    city: ""
  });
  function handleChange (e) {
    const {name , value} = e.target;

    setUserData((prevData) => ({
      ...prevData , [name] : value
    }))
  }
  return (
    <div>
      <p>{userData.name}</p>
      <p>{userData.age}</p>
      <p>{userData.city}</p>
      <input type="text" name="name" value={userData.name} onChange={handleChange}  placeholder="name"/>

      <input type="number" name="age" value={userData.age} onChange={handleChange} placeholder="age"/>

      <input type="text" name="city" value={userData.city} onChange={handleChange} placeholder="city"/>

      <button onClick={() => setUserData({ name: "" , age: "" , city:"" })}>Clear All</button>
    </div>
  )
}