import { useState , useEffect } from "react";

export function FetchUsersLE() {
  
  const [users , setUsers] = useState([]);
  const [loading , setLoading] = useState(false); 
  const [error , setError] = useState("");

  useEffect(() => {
    async function getUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok){
          throw new Error("Failed to fetch users!");
        }

        const data = await response.json();

        setUsers(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }
    }

    getUsers();

  } , []);

  if (loading) {
    return <h2>Loading Users...</h2>
  }

  if (error) {
    return <h2>Error: {error}</h2>
  }

  return (
    <div>
      <h2>Users List With Loaind and Error Handling</h2>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.address.city}</p>
        </div>
      ))}
    </div>
  );
}