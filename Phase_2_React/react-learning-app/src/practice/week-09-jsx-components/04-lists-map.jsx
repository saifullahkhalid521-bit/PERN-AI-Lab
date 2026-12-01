  const Users = [
    {id: 1 , name: "Saif" , city: "Ranchi" , role: "WebDev"},
    {id: 2 , name: "Ego" , city: "Delhi" , role: "Trainer"},
    {id: 3 , name: "Robot" , city: "Pune" , role: "Security"},
  ]

export function UserList () {

  return (
    <div>
      {Users.map((user) => (
        <div key= {user.id} style={{ border: "2px solid white" , margin: "10px" , padding: "10px"}}>
        <h3>{user.name}</h3>
        <p>Your city is {user.city} & role is {user.role}</p>
      </div>
      ))}
    </div>
  );
}
export function Child ({data}) {
  return <div style={{border: "1px solid white" , padding: "10px"}}>
    <h3>{data.title}</h3>
    <p>Price: {data.price}</p>
  </div>
}

const product = [
  {id: 1 , title: "Laptop" , price: 50000},
  {id: 2 , title: "Mobile" , price: 25000}
];

export function Parant () {
  return (
    <div>
      {product.map((prod) => (
        <Child key={prod.id} data={prod}/>
      ))}
    </div>
  );
}

const details = [
  {id: 1 , name: "Saif" , role: "Dev" , city:"Ranchi"},
  {id: 2 , name: "Priya" , role: "Markting" , city:"Delhi"},
  {id: 3 , name: "Rohit" , role: "Sales" , city:"Mumbai"},
]
export function CardRender () {
  return (
    <div>
      {details.map((ele) => (
        <div key={ele.id} style={{border:"2px solid white" , padding:"15px  10px"} }>
          <h1>{ele.name}</h1>
          <p>{ele.city}</p>
          <p>{ele.role}</p>
        </div>
      ))}
    </div>
  )
}

// Map practice level by level

// level1
const colors = ["Red" ,  "Green" , "Blue" , "Yellow"];
export function ColorRend() {
  return (
    <div>
      <ul style={{ listStyle:"none"}}>
        {colors.map((ele , index) => (
          <li key={index}>{ele}</li>
        ))}
      </ul>
    </div>
  )
}

const subjects = ["Math" , "Science" , "English"];
export function SubjectList () {
  return <div>
    {subjects.map((ele) => (
      <h3>{ele}</h3>
    ))}
  </div>
}

// level 2
const employees = [
  { id: 1, name: "Saif", role: "Developer" },
  { id: 2, name: "Khalid", role: "Designer" },
  { id: 3, name: "Robot", role: "Manager" }
];
export function EmployeeList() {
  return <div>
    {employees.map((ele) => (
      <div key={ele.id} style ={{border : "1px solid gray" , margin: "10px"}} >
        <h3>{ele.name}</h3>
        <p>{ele.role} </p>
      </div>
    ))}
  </div>
}

const scores = [45 , 80 , 60 , 95 , 30];
export function ScoreList () {
  return (
    <div>
      {scores.map((ele) => (
        <p style={{color: ele>50 ? "green": "red"}}>Score: {ele}</p>
      ))}
    </div>
  )
}

// level 3
export function BookCard({title , author}) {
  return <div style={{border: "1px solid white"}}>
    <h2>{title}</h2>
    <h3>{author}</h3>
  </div>
}
const books = [
  { id: 1, title: "Rich Dad Poor Dad", author: "Robert" },
  { id: 2, title: "Atomic Habits", author: "James Clear" }
];
export function BookList() {
  return (
    <div>
      {books.map((ele) => (
      <BookCard key={ele.id} title={ele.title} author={ele.author}/>
      ))}
    </div>
  )
}

const movies = [
  { id: 1, title: "Inception", genres: ["Sci-Fi", "Thriller"] },
  { id: 2, title: "The Dark Knight", genres: ["Action", "Crime"] }
];
export function Movies () {
  return <div>
    {movies.map((ele) => (
      <div key={ele.id}>
        <h3 >{ele.title}</h3>
        {ele.genres.map((elem) => (
          <span key={elem}>{elem} </span>
        ))}
      </div>
    ))}
  </div>
}

const tasks = [
  {id:1 , task: "Learn React" , isCompleted: true},
  {id:2 , task: "Build Project" , isCompleted: false},
]

export function TaskLst() {
  return (
    <div>
      {tasks.map((ele) =>(
        <p key={ele.id}>{ele.isCompleted ?"✅":"⏳"}{ele.task}</p>
      ))}
    </div>
  )
} 