// import UserProfile from "./01-user-card";
import { UserCard, UserProfile , JsxBasics , MyInfo  } from "./01-user-card";
import {Button, Greeting , Product , AlertButton} from "./03-props";
import {UserList , Parant ,CardRender , ColorRend , SubjectList ,EmployeeList , ScoreList , BookList , Movies , TaskLst} from "./04-lists-map";
import {SimpleCard} from "./prac-compo/05-simple-card";
import {FruitList} from "./prac-compo/06-fruit-list";
import {Greating , Notification , Result , Weather , UserBadge , TodoItem , TweetBox , StockStatus , CartSummary} from "./05-condition";
import {TeamDirectory , SocialPost , MenuList , AlertBox , ProductGrid} from "./09-team-directory";

function clickBtn () {
  console.log("Button clicked!");
}

export function PracticeApp() {
  return (
    <div>
      <h1>My React Learning</h1>

      {/* <UserCard /> */}
      <UserCard name = "Saifullah Khalid🫡" />
      <UserCard name = "Robot🤖" />
      <UserProfile/>
      <JsxBasics/>
      <Greeting name ="Saif Khalid" age ="22" />
      <Greeting name ="Ego fragment" age ="220" />
      <Greeting  />
      <Button text = "click Me"/>
      <Button text = "click Me" color = "red"/>
      <Product data={{title: "Mobile" , price: "25000" , tags: ["electronics" , "tech"]}} />
      {/* <Product /> */}
      <AlertButton  label="Click to Alert"  onClickAction={clickBtn} />
      <UserList />
      <SimpleCard title="First Card" description="This is a simple card component using props" color="lightgreen" />
      <SimpleCard title="Second Card" description="Another card with different props" color="lightyellow" />
      <FruitList />
    </div>
  );
}


export function BrokenComponent () {
  return (
    <div className="box">
      <h1>Hello</h1>
      <img src="pic.jpg" alt="load jpg"/>
      <p style={{ color: "red" }}>Red Text</p>
      <br />

      <MyInfo name = "Ego" city= "Ranchi" goal= "Fullstack Developer👽"/>
      <MyInfo name="Robot" city="Pune" goal="Take over World👽"/>
      <MyInfo name="Khalid" city="Delhi" goal="Frontend Dev👽"/>
    </div>
  )
}

export function StyledBox () {
  const age = 22;
  return (
    <div className="styledBox" style={{backgroundColor : "lightblue" , padding: "20px" , border: "10px"}}>
      <h3>2 + 2 = {2 + 2}</h3>
      <p>I am {age} year old</p>
    </div>
  );
}

export function ProfileCard2 () {
  const name = "Saifullah";
  const role = "Front-end-developer";
  const skills = ["HTML" , "CSS" , "JS"];
  const experience = 2;

  return (
    <>
    <div style={{border: "2px solid white" , padding: "15px" , width: "300px" , margin: "auto"}}>
    <h2>My name is : {name}</h2>
    <p>My role is : {role}</p>
    <p>My skills are {skills.join(" . ")}</p>
    <p>My experience {1+ experience} years</p>
    </div>
    {/* Profile Card */}
    </>
    
  )
}
// export default PracticeApp;

// --------- map in react ----------------

const products = [
  {id:1 , title: "Laptop" , price: 50000, tags: ["electronics" , "tech"]},
  {id:2 , title: "Mobile" , price: 25000, tags: ["electronics" , "mobile"]},
  {id:3 , title: "Headphones" , price: 2000, tags: ["audio" , "tech"]},
];

export function MapOne () {
  return (
    <div>
          {products.map((product) => (
          <Product key={product.id} data={product}/>
        ))}
        <Parant />
        <CardRender/>
        <ColorRend/>
        <SubjectList/>
        <EmployeeList/>
        <ScoreList/>
        <BookList/>
        <Movies/>
        <TaskLst/>
    </div>
  );
}

export function Condition () {
  return (
    <div>
      <Greating isLoggedIn={true} />
      <Greating isLoggedIn={false} />
      <Notification hasNotification={true} count={3}/>
      <Result/>
      <Weather temperature={31} />
      <Weather temperature={11} />
      <Weather temperature={20} />
      <UserBadge isAdmin={true} username={"Saifullah"} />
      <UserBadge isAdmin={false} username={"Crab"} />
      <TodoItem task={"Learn JS"} isDone={true}/>
      <TodoItem task={"Learn React"} isDone={false}/>
      <TweetBox text={"My name is Saifullah kahlid "}/>
      <StockStatus itemName={"Shoes"} stock={0}/>
      <StockStatus itemName={"Shoes"} stock={4}/>
      <StockStatus itemName={"Shoes"} stock={14}/>
      <CartSummary itemCount={5} isLoggedIn={true} />
      <CartSummary itemCount={0} isLoggedIn={true} />
      <CartSummary itemCount={5} isLoggedIn={false} />
    </div>
  )
}

export function StandAloneCompo () {
  return (
    <div>
      <TeamDirectory/>
      <SocialPost username={"Saifullah"} caption={"morning of the day"} likes={43}/>
      <MenuList/>
      <AlertBox type={"success"} children={"first class"}/>
      <AlertBox type={"error"} children={"first class"}/>
      <AlertBox type={"warning"} children={"first class"}/>
      <ProductGrid/>
    </div>
  )
}