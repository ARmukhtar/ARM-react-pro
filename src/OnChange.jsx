import React, { useState } from 'react'

export default function OnChange(){
  const [name, setName] = useState("")

  const handleChange = (e) => {
    setName (e.target.value)
  }
  return(
    <div>
      <input type="text" onChange={handleChange} placeholder='Enter Name' />
      <p>Your name is: {name}</p>
    </div>
  )
}
