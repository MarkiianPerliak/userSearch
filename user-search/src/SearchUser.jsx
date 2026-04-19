import React from 'react'
import { useState, useEffect } from 'react'

export const SearchUser = () => {
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchUsers()
  }, [query])

  const fetchUsers = () => {
    setLoading(true)
    fetch(`https://jsonplaceholder.typicode.com/users?q=${query}`)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .finally(() => setLoading(false))
  }

  const handleInput = (e) => {
      setQuery(e.target.value)
  }

      return (
      <div style={{ padding: "20px" }}>
        <input
          type="text"
          value={query}
          onChange={handleInput}
          placeholder="Search users..."
        />
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </div>
    );
}