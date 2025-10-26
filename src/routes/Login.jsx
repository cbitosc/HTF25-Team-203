import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { createOrganizer, validateOrganizer } from '../services/storage'


export default function Login(){
const [isSignup, setIsSignup] = useState(false)
const [username, setUsername] = useState('')
const [password, setPassword] = useState('')
const [err, setErr] = useState('')
const nav = useNavigate()


const onSubmit = (e) =>{
e.preventDefault()
try{
if(isSignup){
createOrganizer({username, password})
alert('Signup successful — now login')
setIsSignup(false)
setUsername('')
setPassword('')
return
}
const org = validateOrganizer({username, password})
if(!org) return setErr('Invalid credentials')
// store current org in sessionStorage
sessionStorage.setItem('MME_ORG', JSON.stringify(org))
nav('/dashboard')
}catch(e){
setErr(e.message)
}
}


return (
<div className="card">
<h2>{isSignup ? 'Organizer Signup' : 'Organizer Login'}</h2>
<form onSubmit={onSubmit} className="form">
<label>Username
<input value={username} onChange={e=>setUsername(e.target.value)} required />
</label>
<label>Password
<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
</label>
{err && <div className="error">{err}</div>}
<div className="row">
<button type="submit">{isSignup ? 'Sign up' : 'Login'}</button>
<button type="button" className="link" onClick={()=>setIsSignup(s=>!s)}>{isSignup ? 'Have an account? Login' : 'New? Signup'}</button>
</div>
</form>
</div>
)
}