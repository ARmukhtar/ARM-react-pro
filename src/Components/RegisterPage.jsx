
import React, { useState } from 'react';


function RegisterPage() {
const[name,setName] = useState("")
  const[mobile,setMobile]= useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [nameerror,setNameError] = useState("")
   const [emailerror,setEmailError] = useState("")
    const [mobileerror,setMobileError] = useState("")
     const [passerror,setPasswordError] = useState("")

  const handleSubmit = (e) =>{
    e.preventDefault()
   
    if(name === ""){
      setNameError("*Please enter your username.")
    }
    else  if(email === ""){
      setEmailError("*Please enter your email-ID.")
    }
    else if(mobile === ""){
      setMobileError("*Please enter your mobile no.")
    }
    else if(password === ""){
      setPasswordError("*Please enter your password.")
    }
    else{
      alert("Login Successful")
  setEmail("")
  setPassword("")
  setName("")
  setMobile("")
  setMobileError("")
  setEmailError("")
  setPasswordError("")
  setNameError("")
    }
  }

  return(
    <div style={{width:'300px',margin:'20px auto'}}>
      <form onSubmit={handleSubmit}>
         <h2  style={{marginBottom:'10px'}}>Registration page</h2>
         <label htmlFor="">Name</label>
         <input type="text" value={name}
         onChange={(e)=> setName(e.target.value)}
         style={{width:'80%',padding:'10px'}} />
          {nameerror && <p style={{color:'red',marginBottom:'10px'}}>{nameerror}</p>}

          <label htmlFor="">Email ID</label>
          <input type="email" value={email} 
         onChange={(e)=> setEmail(e.target.value)}
         style={{width:'80%',padding:'10px'}} />
          {emailerror && <p style={{color:'red',marginBottom:'10px'}}>{emailerror}</p>}

           <label htmlFor="">Mobile No</label>
          <input type="text" value={mobile}
         onChange={(e)=> setMobile(e.target.value)}
         style={{width:'80%',padding:'10px'}} />
          {mobileerror && <p style={{color:'red',marginBottom:'10px'}}>{mobileerror}</p>}

           <label htmlFor="">Password</label>
         <input type="password" value={password} 
         onChange={(e)=> setPassword(e.target.value)}
         style={{width:'80%',padding:'10px'}} />

         {passerror && <p style={{marginBottom:'10px',color:'red'}}>{passerror}</p>}

          <button style={{width:'70%',padding:'10px',color:'white', background:'blue',outline:'none', fontWeight:'700',border:'none',
            cursor:'pointer',marginTop:'10px'}}>Register</button>


      </form>
     

    </div>
  )

}

export default RegisterPage