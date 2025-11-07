import React, {useState} from 'react'
import { useParams } from 'react-router-dom'
import { listAttendees, markCheckIn } from '../services/storage'


export default function QRScanner(){
const { id } = useParams()
const [input, setInput] = useState('')
const [msg, setMsg] = useState('')
const [attendees, setAttendees] = useState(listAttendees(id))


const onCheck = () =>{
try{
const parsed = JSON.parse(input)
if(parsed.eventId !== id) return setMsg('QR does not belong to this event')
const ok = markCheckIn(id, parsed.attendeeId)
if(!ok) return setMsg('Already checked in or attendee not found')
setMsg('Checked in successfully')
setAttendees(listAttendees(id))
}catch(e){
setMsg('Invalid QR payload — paste the QR JSON text or use the data string from the QR')
}
}


return (
<div className="card">
<h2>QR Check-in Scanner (Paste QR text)</h2>
<p>For this demo, open the attendee's QR image, copy the embedded text (the QR encodes a JSON string), then paste it here. In a production app you would use a camera + scanner library.</p>
<textarea value={input} onChange={e=>setInput(e.target.value)} rows={6} placeholder='Paste QR json string here' />
<div className="row">
<button onClick={onCheck}>Validate & Check-in</button>
</div>
{msg && <div className="muted">{msg}</div>}


<h3>Attendees</h3>
<ul>
{attendees.map(a => (
<li key={a.id}>{a.name} - {a.email} - {a.checkedIn ? '✅ Checked-in' : '— Not yet'}</li>
))}
</ul>
</div>
)
}