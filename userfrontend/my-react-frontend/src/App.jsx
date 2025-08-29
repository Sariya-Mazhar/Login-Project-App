import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { NavLink } from 'react-router-dom'
import Login from './Components/Login'
import Register from './Components/Register'

import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    
      <div>
        
        <NavLink to="/Register" style={{ margin: "0px 400px"   }}>Register</NavLink>
        <NavLink to="/Login">Login</NavLink>

        <Routes>
        
        <Route path="/login" element={<Login />} /> 
        <Route path="/register" element={<Register />} /> 
        </Routes>
        
      </div>
     
  )
}

export default App
