import React from 'react'

export default function FormSubmit(){
  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Form Submitted")
  }
  return(
    <div>
      <form onSubmit = {handleSubmit}>
        <input type="text"placeholder='Enter Email' required /> <br />
        <input type="text"placeholder='Enter Password' required /> <br />
        <button type="submit">Sign in</button>

      </form>
    </div>
  )
}