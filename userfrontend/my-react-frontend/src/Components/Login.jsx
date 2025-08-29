import React from 'react'
import { useState } from 'react'
import axios from "axios"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [msg, setMsg] = useState("")

  const handleEmail = (e) => {
    setEmail(e.target.value);
  }

  const handlePassword = (e) => {
    setPassword(e.target.value);
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try{
      const res = await axios.post("http://localhost:3056/auth/login",{
        email,
        password
      });
      console.log("token from backend",res.data.token);
      localStorage.setItem("token",res.data.token)
      setMsg("login successful");
    } catch(err){
      setMsg(err.message)
    }
    
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2>Login Form</h2>

        <label htmlFor="email">Enter Email:</label>
        <input type="email" onChange={handleEmail} value={email}
          required
        />

        <label htmlFor="password">Enter Password:</label>
        <input type="password" onChange={handlePassword} value={password}
          required
        />

        <button >Login</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  )
}

export default Login
