import React, {useState, useEffect} from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [editingUserId, setEditingUserId] = useState(null)

  const API_URL = import.meta.env.VITE_API_URL
  
  // Fetch users from API on component mount
    useEffect(() => {
      axios.get(`${API_URL}/users`)
        .then(res => {
          setUsers(res.data)
          setLoading(false)
          console.log(res.data) // this will log the data to the console
         })
        .catch(err => {
          console.error('Error fetching data:', err)
          setLoading(false)
        })
    }, [])
  
  // create user
  const handleSubmit = (e) => {
    e.preventDefault()
  
    axios.post(`${API_URL}/users`, {
      name,
      email,
      phone
    })
    .then(res => {
      setUsers([...users, res.data])
      setName('')
      setEmail('')
      setPhone('')
    })
    .catch(err => {
      console.error('Error creating user:', err)
    })
  }

  // update user
  const handleUpdate = (id) => {
    axios.put(`${API_URL}/users/${id}`, {
      name,
      email,
      phone
    })
    .then(res => {
      const updatedUsers = users.map(user => user.id === id ? res.data : user)
      setUsers(updatedUsers)
      setEditingUserId(null)
      setName('')
      setEmail('')
      setPhone('')
    })
    .catch(err => {
      console.error('Error updating user:', err)
    })
  }

  // handle edit button click
  const handleEdit = (user) => {
    setEditingUserId(user.id)
    setName(user.name)
    setEmail(user.email)
    setPhone(user.phone)
  }

  // delete user
  const handleDelete = (id) => {
    axios.delete(`${API_URL}/users/${id}`)
    .then(() => {
      const filteredUsers = users.filter(user => user.id !== id)
      setUsers(filteredUsers)
    })
    .catch(err => {
      console.error('Error deleting user:', err)
    })
  }

  return (
    <>  
      <div className='p-3'>
        <h2 className='text-[26px] font-bold text-blue-600 underline'>API integration</h2>
      </div>
      {/* Create user form */}
      <div className='p-3'>
        <h3 className='text-[22px] font-bold text-green-600'>Create User</h3>
        <form onSubmit={handleSubmit} className='flex flex-col gap-2 w-full md:w-1/2'>
          <input 
            type="text"
            placeholder='Name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            className='p-2 border rounded'
          />
          <input 
            type="email"
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='p-2 border rounded'
          />
          <input 
            type="text"
            placeholder='Phone'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className='p-2 border rounded'
          />
          <button type='submit' className='bg-blue-600 text-white p-2 rounded'>Create User</button>
        </form>
      </div>

      {/* update users form */}
      {editingUserId && (
        <div className='p-3'>
          <h3 className='text-[22px] font-bold text-green-600'>Update User</h3>
          <form onSubmit={(e) => {
            e.preventDefault()
            handleUpdate(editingUserId)
          }} className='flex flex-col gap-2 w-full md:w-1/2'>
            <input 
              type="text"
              placeholder='Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='p-2 border rounded'
            />
            <input 
              type="email"
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='p-2 border rounded'
            />
            <input 
              type="text"
              placeholder='Phone'
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className='p-2 border rounded'
            />
            <button type='submit' className='bg-yellow-500 text-white p-2 rounded'>Update User</button>
          </form>
        </div>
      )}

      {/* User List */}
      <div className='p-3'>
        <h3 className='text-[22px] font-bold text-green-600'>Users List</h3>
        {loading ?
          <div className='h-screen flex justify-center items-center'>
            <p className='text-gray-500 font-semibold text-lg text-blue-700'>Loading...</p>
          </div>
          : (
          <table className='min-w-full'>
            <thead>
              <tr className='bg-gray-200 text-left'>
                <th className='p-2'>Name</th>
                <th className='p-2'>Email</th>
                <th className='p-2'>Phone</th>
                <th className='p-2'>Actions</th>
              </tr>
            </thead>
            <tbody>
            {users.map(user => (
              <tr key={user.id} className='border'>
                <td className='p-2'>{user.name}</td>
                <td className='p-2'>{user.email}</td>
                <td className='p-2'>{user.phone}</td>
                {/* Actions buttons */}
                <td className='p-2'>
                  <button 
                    onClick={() => handleEdit(user)}
                    className='bg-yellow-500 text-white p-1 rounded mr-2'
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(user.id)}
                    className='bg-red-500 text-white p-1 rounded'
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}

export default App
