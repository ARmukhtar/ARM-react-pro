import React from 'react'

export default function IfElse(){
  const loggedIn = false
  if(loggedIn){
    return(
      <div>
        <h2>Welcome Back!</h2>
        <p>You are logged In</p>
      </div>
    )
  }
  else{
   
  return (
    <div>
      <h2>Please Login</h2>
      <p>You need to login to continue</p>
    </div>
  )
  }
}