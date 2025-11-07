import React, {useState} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { addAttendee } from '../services/storage'
import QRCode from 'qrcode'
import { shortId } from '../utils/id'


export default function Registration(){
const { id } = useParams()
const nav = useNavigate()
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [phone, setPhone] = useState('')
const [err, setErr] = useState('')


const onSubmit = async (e)=>{
e.preventDefault()
if(!name || !email) return setErr('Name and Email required')
const attendeeId = shortId('att')
const payload = { id: attendeeId, name, email, phone, checkedIn: false }
// generate QR payload (string) — encode eventId + attendeeId
const qrStr = JSON.stringify({ eventId: id, attendeeId })
const qrDataUrl = await QRCode.toDataURL(qrStr)
payload.qr = qrStr
payload.qrDataUrl = qrDataUrl
addAttendee(id, payload)
// pass attendee id via state or read from storage in success page
nav(`/event/${id}/success`, { state: { attendeeId } })
}


return (
<div className="card">
<h2>Register for Event</h2>
<form onSubmit={onSubmit} className="form">
<label>Name<input value={name} onChange={e=>setName(e.target.value)} required/></label>
<label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
<label>Phone<input value={phone} onChange={e=>setPhone(e.target.value)}/></label>
{err && <div className="error">{err}</div>}
<div className="row">
<button type="submit">Submit & Generate QR</button>
</div>
</form>
</div>
)
}