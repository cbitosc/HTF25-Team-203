import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { createEvent } from '../services/storage'
import { shortId } from '../utils/id'


export default function CreateEvent(){
const nav = useNavigate()
const org = JSON.parse(sessionStorage.getItem('MME_ORG') || 'null')
if(!org) { nav('/login'); return null }


const [name, setName] = useState('')
const [date, setDate] = useState('')
const [venue, setVenue] = useState('')
const [link, setLink] = useState('')
const [desc, setDesc] = useState('')


const onSubmit = (e)=>{
e.preventDefault()
const ev = createEvent(org.id, { name, date, venue, link, desc })
alert('Event created! Share link: ' + window.location.origin + '/event/' + ev.id)
nav('/dashboard')
}


return (
<div className="card">
<h2>Create Event</h2>
<form onSubmit={onSubmit} className="form">
<label>Event Name<input value={name} onChange={e=>setName(e.target.value)} required/></label>
<label>Date & Time<input type="datetime-local" value={date} onChange={e=>setDate(e.target.value)} required/></label>
<label>Venue (or leave blank for online)<input value={venue} onChange={e=>setVenue(e.target.value)}/></label>
<label>Online Link<input value={link} onChange={e=>setLink(e.target.value)}/></label>
<label>Description<textarea value={desc} onChange={e=>setDesc(e.target.value)}/></label>
<div className="row">
<button type="submit">Create Event</button>
</div>
</form>
</div>
)
}