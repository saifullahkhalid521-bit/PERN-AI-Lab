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