import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles.css'

export default function Home() {
  const nav = useNavigate()
  return (
    <div className="home-container">
      <div className="brand-box">ManageMyEvent</div>
      <div className="login-row">
        <div className="login-card" onClick={()=>nav('/login')}>
          <h3>Organizer Login</h3>
        </div>
        <div className="login-card" onClick={()=>nav('/attendee-login')}>
          <h3>Attendee Login</h3>
        </div>
      </div>
    </div>
  )
}
