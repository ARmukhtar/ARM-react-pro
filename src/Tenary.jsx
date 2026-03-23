import React from 'react'

export default function Tenary(){
  const isMember = true
  return (
    <div>
      <h1>MemberShip Status</h1>
      {isMember? <p>Welcome premuim member</p>: <p>Please subscribe to be a member</p>}
    </div>
  )
}