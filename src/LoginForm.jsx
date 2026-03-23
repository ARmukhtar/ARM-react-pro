import React, { use, useState } from 'react'
 export default function LoginForm(){
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [error,setError] = useState("")

  const handleSubmit = (e) =>{
    e.preventDefault()
    if(email === "" || password == ""){
      setError("All Fields are required")
    }
    else{
      alert("Login Successful")
  setEmail("")
  setPassword("")
  setError("")
    }
  }

  return(
    <div style={{width:'300px',margin:'20px auto'}}>
      <form onSubmit={handleSubmit}>
         <h2>Login</h2>
         <input type="email" value={email} placeholder='Email'
         onChange={(e)=> setEmail(e.target.value)}
         style={{width:'80%',padding:'10px',marginBottom:'10px'}} />

         <input type="password" value={password} placeholder='Password'
         onChange={(e)=> setPassword(e.target.value)}
         style={{width:'80%',padding:'10px',marginBottom:'10px'}} />

         {error && <p style={{color:'red'}}>{error}</p>}

          <button style={{padding:'10px',color:'white', background:'tomato',outline:'none', fontWeight:'700',border:'none',
            cursor:'pointer',marginTop:'10px'}}>Login</button>


      </form>
     

    </div>
  )

 }
 