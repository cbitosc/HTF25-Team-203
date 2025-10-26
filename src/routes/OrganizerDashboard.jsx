import React, {useEffect, useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { listEventsByOrg } from '../services/storage'


export default function OrganizerDashboard(){
const nav = useNavigate()
const org = JSON.parse(sessionStorage.getItem('MME_ORG') || 'null')
useEffect(()=>{
if(!org) nav('/login')
},[])
const [events, setEvents] = useState([])
useEffect(()=>{
if(org) setEvents(listEventsByOrg(org.id))
},[org])


return (
<div className="card">
<h2>Organizer Dashboard</h2>
<div className="row">
<Link to="/create"><button>Create New Event</button></Link>
</div>


<h3>Your Events</h3>
{events.length === 0 && <p>No events yet.</p>}
<ul className="event-list">
{events.map(ev => (
<li key={ev.id} className="event-item">
<div>
<strong>{ev.name}</strong>
<div className="muted">{ev.date} @ {ev.venue || ev.link}</div>
</div>
<div className="event-actions">
<Link to={`/event/${ev.id}`}><button>View Event</button></Link>
<Link to={`/dashboard/${ev.id}/scan`}><button>QR Scanner</button></Link>
<Link to={`/dashboard/${ev.id}/analytics`}><button>Analytics</button></Link>
</div>
</li>
))}
</ul>
</div>
)
}