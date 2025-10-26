import React from 'react'
import { useParams } from 'react-router-dom'
import { listAttendees, getEvent } from '../services/storage'


export default function Analytics(){
const { id } = useParams()
const attendees = listAttendees(id)
const event = getEvent(id)
const total = attendees.length
const checked = attendees.filter(a=>a.checkedIn).length


return (
<div className="card">
<h2>Analytics — {event?.name}</h2>
<div className="stat">Total Registrations: <strong>{total}</strong></div>
<div className="stat">Total Check-ins: <strong>{checked}</strong></div>
<h3>Attendee List</h3>
<table className="table">
<thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Status</th></tr></thead>
<tbody>
{attendees.map(a => (
<tr key={a.id}><td>{a.name}</td><td>{a.email}</td><td>{a.phone}</td><td>{a.checkedIn ? 'Checked-in' : 'Not yet'}</td></tr>
))}
</tbody>
</table>
</div>
)
}