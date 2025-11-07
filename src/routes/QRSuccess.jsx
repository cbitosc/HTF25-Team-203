import React from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { listAttendees } from '../services/storage'


export default function QRSuccess(){
const { id } = useParams()
const loc = useLocation()
const attendeeId = loc.state?.attendeeId
const attendees = listAttendees(id)
const attendee = attendees.find(a => a.id === attendeeId)
if(!attendee) return <div className="card"><h3>Registration not found</h3></div>


return (
<div className="card">
<h2>Registration Successful</h2>
<p><strong>{attendee.name}</strong></p>
<p>Show this QR at the entrance (download or screenshot)</p>
<div className="qr-box">
<img src={attendee.qrDataUrl} alt="QR code" />
</div>
<a href={attendee.qrDataUrl} download={`${attendee.name}_qr.png`}><button>Download QR</button></a>
</div>
)
}