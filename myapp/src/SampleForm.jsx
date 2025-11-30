import { useState } from "react"
import React from 'react'

function SampleForm() {
  const [name,setName] =useState("")
  const [password,setPassword] =useState("")
const handleSubmit= (e) =>{
 e.preventDefault()
 console.log(name,password)
}
  return (
    
    <div>
      Sample Form Component
      <form onSubmit={handleSubmit}>
        <label>User Name</label>
        <input type='username' value={name} onChange={(e)=>setName(e.target.value)}></input>
            <label>Password</label>
        <input type='username' value={password}onChange={(e)=>setPassword(e.target.value)}></input>
        <input type="submit"/>
      </form>
    </div>
  )
}

export default SampleForm
