// src/utils/localDB.js

const KEY = 'MME_DB_v1';

// 🔹 Read the database from localStorage or initialize it
function read() {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    const init = { organizers: [], events: [], attendees: {} };
    localStorage.setItem(KEY, JSON.stringify(init));
    return init;
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error('Corrupted DB, resetting...', err);
    const init = { organizers: [], events: [], attendees: {} };
    localStorage.setItem(KEY, JSON.stringify(init));
    return init;
  }
}

// 🔹 Write updated data back to localStorage
function write(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

// ======================================================
// 🔸 ORGANIZER FUNCTIONS
// ======================================================

export function createOrganizer({ username, password }) {
  const db = read();
  if (db.organizers.find(o => o.username === username))
    throw new Error('Organizer already exists');
  
  const id = 'org_' + Date.now();
  db.organizers.push({ id, username, password });
  write(db);
  return { id, username };
}

export function validateOrganizer({ username, password }) {
  const db = read();
  const org = db.organizers.find(
    o => o.username === username && o.password === password
  );
  return org ? { id: org.id, username: org.username } : null;
}

// ======================================================
// 🔸 EVENT FUNCTIONS
// ======================================================

export function createEvent(orgId, event) {
  const db = read();
  const id = 'evt_' + Date.now();
  const newEvent = { id, organizer: orgId, ...event };
  db.events.push(newEvent);
  db.attendees[id] = db.attendees[id] || [];
  write(db);
  return newEvent;
}

export function listEventsByOrg(orgId) {
  const db = read();
  return db.events.filter(e => e.organizer === orgId);
}

export function getEvent(id) {
  const db = read();
  return db.events.find(e => e.id === id);
}

// ======================================================
// 🔸 ATTENDEE FUNCTIONS
// ======================================================

export function addAttendee(eventId, attendee) {
  const db = read();
  const list = db.attendees[eventId] || [];
  const newAttendee = {
    ...attendee,
    id: 'att_' + Date.now(),
    checkedIn: false
  };
  list.push(newAttendee);
  db.attendees[eventId] = list;
  write(db);
  return newAttendee;
}

export function listAttendees(eventId) {
  const db = read();
  return db.attendees[eventId] || [];
}

export function markCheckIn(eventId, attendeeId) {
  const db = read();
  const list = db.attendees[eventId] || [];
  const attendee = list.find(a => a.id === attendeeId);
  if (!attendee) return false;
  if (attendee.checkedIn) return false;
  attendee.checkedIn = true;
  db.attendees[eventId] = list;
  write(db);
  return true;
}
