import React, { useState, useEffect } from 'react'
import instance from '../api/axios'

function About() {
  const [users, setUsers] = useState([])
  const [order, setOrder] = useState("asc")

  const fetchUsers = async () => {
    try {
      const res = await instance.get('/api/users')

      
      const sorted = res.data.sort((a, b) => a.age - b.age)
      setUsers(sorted)

    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

 
  return (
    <div>
      <h1 className='text-center text-2xl'>Users Table</h1>

     
    <center>
      <table border="1" cellSpacing="0" cellPadding="10" >
        <thead>
          <tr>
            <th>ID</th>
            <th>Fname</th>
            <th>Lname</th>
            <th >
              Age ⬍
            </th>
            <th>Location</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.fname}</td>
              <td>{u.lname}</td>
              <td>{u.age}</td>
              <td>{u.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </center>
    </div>
  )
}

export default About