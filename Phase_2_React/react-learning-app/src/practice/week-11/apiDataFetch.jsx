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