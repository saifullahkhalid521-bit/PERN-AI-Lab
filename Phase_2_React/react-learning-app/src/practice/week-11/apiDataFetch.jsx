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

      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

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

export function PostByUser () {
  const [post , setPost] = useState([]);
  const [userId , setUserId] = useState(1);

  useEffect(() => {

    async function userData() {
      
      const getUser = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)

      const data = await getUser.json();

      setPost(data);
    }
    userData();
  } , [userId])

  return (
    <div>
      <select value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
        <option value="" disabled>Select User</option>
        <option value="1">01 User</option>
        <option value="2">02 User</option>
        <option value="3">03 User</option>
        <option value="4">04 User</option>
        <option value="5">05 User</option>
        <option value="6">06 User</option>
        <option value="7">07 User</option>
        <option value="8">08 User</option>
        <option value="9">09 User</option>
        <option value="10">10 User</option>
      </select>

      {post.map((item) => (
  <div key={item.id}>
    <h2>{item.title}</h2>
    <p>{item.body}</p>
  </div>
))}
    </div>
  )
}

export function SearchPosts () {
  const [post , setPost] = useState([]);
  const [search , setSearch] = useState("");

  useEffect(() => {

    async function userData() {
      
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");

      const data = await response.json();

      setPost(data);
    }
    userData();
  } , []);

  const filteredUserPost = post.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return(
   <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h2>Post List</h2>

      <input
        type="text"
        placeholder="Search Post..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        {filteredUserPost.length > 0 ? (
          filteredUserPost.map((post) => (
            <div
              key={post.id}
              style={{ border: "1px solid white" }}
            >
              <h3>{post.title}</h3>
              <h5>{post.body}</h5>
              
            </div>
          ))
        ) : (
          <h3>No Post Found</h3>
        )}
      </div>
    </div>
  )
}