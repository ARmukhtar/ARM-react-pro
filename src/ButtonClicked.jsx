import React from 'react'

export default function ButtonClicked(){
  const handleClick = () => {
    alert("Button Clicked")
  }
  return (
    <div>
      <button onClick={handleClick} style={{padding:'2%',borderRadius:'3px',border:'none',
         cursor:'pionter', background:'lightblue',color:'white'}}>Click me</button>
    </div>
  )
}