import { useState, useEffect } from "react";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState(""); 

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=40")
      .then((res) => res.json())
      .then((data) => setUsers(data.results))
      .catch((err) => console.log(err));
  }, []);

 
  const filteredUsers = users.filter((user) => {
    const fullName =
      `${user.name.first} ${user.name.last}`.toLowerCase();
    return fullName.includes(search.toLowerCase());
  });

  return (
    <div className="app-container">
      <h1>User Dashboard</h1>

 
      <input
        type="text"
        placeholder="Search by name..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;

