const teamData = [
  { id: 1, name: "Saifullah", role: "Frontend Dev", isActive: true, skills: ["React", "JS"] },
  { id: 2, name: "Khalid", role: "Backend Dev", isActive: false, skills: ["Node", "DB"] },
  { id: 3, name: "Robot", role: "AI Engineer", isActive: true, skills: ["Python", "ML"] }
];


export function MemberCard ({name , role , isActive , skills}) {
  return (
    <div style={{border: "1px solid white" , margin: "20px" , width:"200px" , padding: "20px"}}>
          <h3>{name}</h3>
          <p>{role}</p>
          {skills.map((elem) => (
            <span  key={elem}>{elem}{" "}</span>
          ))}
          {isActive ? <p>🟢 Active</p> : <p>🔴 Inactive</p> }
    </div>
  );
}

export function TeamDirectory () {
  return (
    <div style={{display: "flex" , justifyContent: "center" , alignItems: "center"}}>
      {teamData.length === 0 && <h2>No member found!</h2> }
      {teamData.map((ele) => (
        <MemberCard key={ele.id} name={ele.name} role={ele.role} isActive={ele.isActive} skills={ele.skills}/>
      ))}
    </div>
  );
}

export function SocialPost ({username , caption , likes= 0}) {
  return (
    <div style={{border: "1px solid white" , borderRadius: "8px" , padding: "20px  15px", width: "20%"}}>
      <h4>{username}</h4>
      <p>{caption}</p>
      {likes === 0 ? <span>No likes yet</span> : <span>{likes} Likes ❤️</span> }
    </div>
  )
}


const menu = [
  { id: 1, item: "Pizza", isVeg: true, price: 250 },
  { id: 2, item: "Burger", isVeg: false, price: 150 },
  { id: 3, item: "Pasta", isVeg: true, price: 200 }
];
export function MenuList () {
  return (
    <>
    {menu.map((ele) => (
      <div key={ele.id}>
        <h3>{ele.item}</h3>
        <p>{ele.price}</p>
        {ele.isVeg ? <span>🟢 Veg</span> : <span>🔴 Non-Veg</span> }
      </div>
    ))}
    </>
  )
}

export function AlertBox ({type , children}) {
  return (
    <>
    {type === "success" ? (<div style={{backgroundColor: "#d4edda"}}>{children}</div>) : type === "error" ? (<div style={{backgroundColor:"#f8d7da"}} >{children}</div>) : (<div style={{backgroundColor: "#FFFFE0"}}>{children}</div> ) }
    </>
  )
}


const products = [
  { id: 1, name: "Laptop", price: 50000, inStock: true },
  { id: 2, name: "Mouse", price: 500, inStock: false },
  { id: 3, name: "Keyboard", price: 1500, inStock: true }
];

export function ProductCard ({name , price , inStock}) {
  return (
    <div style={{width:"20%" , border:"1px solid white" , borderRadius: "8px" , padding: "20px" , margin :  "10px"}}>
      <h3>{name}</h3>
      <p>₹{price}</p>
      {inStock ? <button>Add to Cart</button> : <button type="button" disabled>Out of Stock</button> }
    </div>
  )
}

export function ProductGrid () {
  return (
    <div style={{display: "flex" , justifyContent: "center" , alignItems: "center"}}>
      {products.map((ele) => (
        <ProductCard key={ele.id} name={ele.name} price={ele.price} inStock={ele.inStock} />
      ))}
    </div>
  )
}