import React from 'react'
import { Link, useLocation } from 'react-router-dom'


export default function Navbar(){
const loc = useLocation()
return (
<nav className="nav">
<div className="brand">ManageMyEvent</div>
<div className="links">
<Link to="/login" className={loc.pathname === '/login' ? 'active' : ''}>Login</Link>
<Link to="/dashboard">Dashboard</Link>
</div>
</nav>
)
}