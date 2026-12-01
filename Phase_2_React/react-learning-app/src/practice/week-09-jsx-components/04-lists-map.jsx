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