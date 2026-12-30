import { useState , useEffect } from "react";

export function FetchUsers () {

  const [users , setUsers] = useState([]);

  useEffect(() => {
    async function getUsers() {

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();

      setUsers(data);

      console.log(data);
    }

    getUsers();

  } , []);

  return (
    <div>
      <h2>Fetch Users</h2>
    </div>
  )
}


export function UsersRender () {

  const [users , setUsers] = useState([]);

  useEffect(() => {

    async function getUsers() {
      
      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      const data = await response.json();

      setUsers(data);
    }

    getUsers();
  },[]);

  return(
    <div style={{display: "flex" , flexDirection: "column" , justifyContent: "center" , alignItems: "center"}}>
      <h2>Users List</h2>
      <div>
      {users.map((user) => (
        <div key={user.id} style={{ border: "1px solid white" , width: "200px"}}>
          <h3>{user.name}</h3>
          <h5>{user.email}</h5>
          <h5>{user.address.city}</h5>
        </div>
      ))}
    </div>
  </div>
  )
}

export function UsersRenderFilter() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function getUsers() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();
      setUsers(data);
    }

    getUsers();
  }, []);

  // Filter Users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h2>Users List</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Users List */}
      <div>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              style={{ border: "1px solid white", width: "200px" }}
            >
              <h3>{user.name}</h3>
              <h5>{user.email}</h5>
              <h5>{user.address.city}</h5>
            </div>
          ))
        ) : (
          <h3>No Users Found</h3>
        )}
      </div>
    </div>
  );
}