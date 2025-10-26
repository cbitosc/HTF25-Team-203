import React, {useEffect, useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getEvent, listEventsByOrg } from '../services/storage'

export default function AttendeeDashboard() {
  const nav = useNavigate()
  const att = JSON.parse(sessionStorage.getItem('MME_ATT') || 'null')
  const [events, setEvents] = useState([])

  useEffect(()=>{
    if(!att) nav('/attendee-login')
    // get all events
    const db = JSON.parse(localStorage.getItem('MME_DB_v1') || '{}')
    setEvents(db.events || [])
  },[])

  return (
    <div className="card">
      <h2>Welcome, {att?.name}</h2>
      <h3>Available Events</h3>
      {events.length === 0 && <p>No events available.</p>}
      <ul className="event-list">
        {events.map(ev => (
          <li key={ev.id} className="event-item">
            <div>
              <strong>{ev.name}</strong>
              <div className="muted">{ev.date} @ {ev.venue || ev.link}</div>
            </div>
            <div className="event-actions">
              <Link to={`/event/${ev.id}/register`}><button>Register</button></Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
