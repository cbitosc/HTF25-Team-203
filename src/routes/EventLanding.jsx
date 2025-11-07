import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { getEvent } from '../services/storage'


export default function EventLanding(){
const { id } = useParams()
const ev = getEvent(id)
if(!ev) return <div className="card"><h3>Event not found</h3></div>


return (
<div className="card">
<h2>{ev.name}</h2>
<p><strong>Date:</strong> {ev.date}</p>
<p><strong>Venue/Link:</strong> {ev.venue || ev.link}</p>
<p>{ev.desc}</p>
<Link to={`/event/${id}/register`}><button>Register / RSVP</button></Link>
</div>
)
}