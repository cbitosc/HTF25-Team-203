import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import Login from "./routes/Login";
import OrganizerDashboard from "./routes/OrganizerDashboard";
import CreateEvent from "./routes/CreateEvent";
import EventLanding from "./routes/EventLanding";
import Registration from "./routes/Registration";
import QRSuccess from "./routes/QRSuccess";
import QRScanner from "./routes/QRScanner";
import Analytics from "./routes/Analytics";
import AttendeeLogin from './routes/AttendeeLogin'
import AttendeeDashboard from './routes/AttendeeDashboard'


export default function App() {
  return (
    <Routes>
  
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/dashboard" element={<OrganizerDashboard/>} />
      <Route path="/create" element={<CreateEvent/>} />
      <Route path="/event/:id" element={<EventLanding/>} />
      <Route path="/event/:id/register" element={<Registration/>} />
      <Route path="/event/:id/success" element={<QRSuccess/>} />
      <Route path="/dashboard/:id/scan" element={<QRScanner/>} />
      <Route path="/dashboard/:id/analytics" element={<Analytics/>} />

      <Route path="/attendee-login" element={<AttendeeLogin/>} />
      <Route path="/attendee-dashboard" element={<AttendeeDashboard/>} />
</Routes>

  );
}
