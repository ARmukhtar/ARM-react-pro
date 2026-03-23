import React, { useState } from 'react'

export default function SubscribeForm(){
  const [email, setEmail] = useState("") // user email
  const [message, setMessage] = useState("") // message display
  const [subscribers, setSubscribers] = useState([]) //
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if(email == ""){
      // alert("Enter your email")
      setMessage("Please enter your email")
      return

    }
    if(subscribers.includes(email)){
      setEmail("You are already subscribed!")
      return
    }
    setSubscribers([...subscribers,email])
    setMessage("You have subscribed successfully")
    setEmail("")
  }
  
  return(
    <div style={{width:'300px',margin:'20px auto'}}>

      <h2>Subscribe</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder='Enter Email' value={email}
        onChange ={(e)=> setEmail(e.target.value)}
        style={{width:'80%',padding:'10px'}} />
        {message && <p style={{color:'red'}}>{message}</p>}

        <button style={{padding:'10px',color:'white', background:'#275Fa7', fontWeight:'700',border:'none',cursor:'pointer',marginTop:'10px'}}> subscribe</button>
      </form>
      
    </div>
  )
}