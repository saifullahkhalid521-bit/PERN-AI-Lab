export function Greating ({isLoggedIn}) {
  return (
  <div>
    {isLoggedIn ?<h2>Welcome, User!</h2>: <h2>Please Sign In</h2>}
  </div>
  );
}

export function Notification ({hasNotification , count}) {
  return (
    <div>
      {hasNotification === true &&<p>You have {count} new Notification</p>}
    </div>
  );
}

const students = [
  {id: 1, name: "Saif" , passed: true},
  {id: 2, name: "Khalid" , passed: false},
]
export function Result () {
  return (
    <div>
      {students.map((ele) => (
        <p key={ele.id}> {ele.passed ?<span>✅ Passed</span>: <span>❌ Failder </span>}</p>
      ))}
    </div>
  );
}

// level 1
export function Weather({temperature}) {
  return (
    <div>
      {temperature >= 30 ? <h2>It's Hot! 🥵</h2> : <h2>normal temperature</h2> }
      {temperature <= 15 &&  <h2>It's Cold!🥶 </h2>}
    </div>
  )
}

export function UserBadge({username , isAdmin}) {
  return (
    <div>
      <h3>{username}</h3>
      {isAdmin === true && <span>👑 Admin</span>}
    </div>
  );
}

// level 2
export function TodoItem ({task , isDone}) {
  return (
    <div style={{border: "1px solid white", padding: "20px"}}>
      {isDone ? <p style={{color: "green"}}>✅{task}</p> : <p style={{color: "red"}}>⏳{task}</p>}
    </div>
  );
}

export function TweetBox ({text}){
  const Characters = text.length
  return (
    <div>
      <p>{text}</p>
      { Characters > 50 ?  <p style={{color: "red"}}>Text is too long!</p>: <p> Text is fine✅</p> }
    </div>
  )
}