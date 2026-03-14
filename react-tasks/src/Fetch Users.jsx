import React, { useState, useEffect, useCallback, useMemo } from "react";

function App() {

  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");

  // Function to fetch users
  const fetchUsers = useCallback(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []);

  // 1. Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // 4. Refetch when filter changes
  useEffect(() => {
    if (filter !== "") {
      fetchUsers();
    }
  }, [filter, fetchUsers]);

  // 5. Cleanup example (timer)
  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Running timer...");
    }, 3000);

    return () => {
      clearInterval(timer);
      console.log("Cleanup executed");
    };
  }, []);

  // 3. Expensive calculation using useMemo
  const averageId = useMemo(() => {
    if (users.length === 0) return 0;
    const total = users.reduce((sum, user) => sum + user.id, 0);
    return total / users.length;
  }, [users]);

  // Filter users
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2>User List</h2>

      {/* 2. Refresh button */}
      <button onClick={fetchUsers}>Refresh</button>

      <br /><br />

      <input
        type="text"
        placeholder="Search user"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <h3>Average ID: {averageId}</h3>

      <ul>
        {filteredUsers.map(user => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;