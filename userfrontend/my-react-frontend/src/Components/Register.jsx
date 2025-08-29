import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const Register = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [msg,setMsg]= useState("")

  const handleEmail = (e) => {
    setEmail(e.target.value);
  }

  const handlePassword = (e) => {
    setPassword(e.target.value);
  }

  const handleSubmit = async(e) => {
    e.preventDefault(); 
    try{
      const res = await axios.post("http://localhost:3056/auth/register",{
        email,
        password
      });
      setMsg(res.data.message);
    } catch(err){
      setMsg(err.message)
    }
    
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2>Register Form</h2>

        <label htmlFor="email">Enter Email:</label>
        <input type="email" onChange={handleEmail} value={email}
          required
        />

        <label htmlFor="password">Enter Password:</label>
        <input type="password" onChange={handlePassword} value={password}
          required
        />

        <button >Register</button>
      </form>
      {msg && <p className='mt-2'>{msg}</p>}
    </div>
  )
}

export default Register
