import React from 'react'

export default function Logical(){
  const hasNotification = true
  return(
    <div>
      <h1>Dashboard</h1>
      {hasNotification && <p>You have new notification</p>}
    </div>
  )
}