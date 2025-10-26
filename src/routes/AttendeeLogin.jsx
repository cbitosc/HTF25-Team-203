import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function AttendeeLogin() {
  const [name, setName] = useState('')
  const nav = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    if(!name) return alert('Enter your name')
    sessionStorage.setItem('MME_ATT', JSON.stringify({name}))
    nav('/attendee-dashboard')
  }

  return (
    <div className="card">
      <h2>Attendee Login</h2>
      <form onSubmit={handleLogin} className="form">
        <label>Name
          <input value={name} onChange={e=>setName(e.target.value)} required/>
        </label>
        <div className="row">
          <button type="submit">Login</button>
        </div>
      </form>
    </div>
  )
}
