import React, { createContext, useState, useEffect, useContext } from "react";
import { UserContext } from "./UserContext";

// Create a Context for events
export const EventContext = createContext();
// Provider component to wrap the app and provide event data/functions
export function EventProvider({ children }) {
  const { user } = useContext(UserContext);
  const [events, setEvents] = useState([]);

 // Per-user storage key to isolate events in localStorage 
  const storageKey = user ? `pep_events_${user.username}` : null;
// Load events from localStorage whenever the storage key changes
  useEffect(() => {
    if (!storageKey) {
      setEvents([]); // no user logged in, clear events
      return;
    }
    const raw = localStorage.getItem(storageKey);
    setEvents(raw ? JSON.parse(raw) : []);
  }, [storageKey]);
// Save events to localStorage whenever events change
  useEffect(() => {
    if (!storageKey) return;
    localStorage.setItem(storageKey, JSON.stringify(events));
  }, [storageKey, events]);
// Add a new event with a unique id
  const addEvent = (ev) => {
    const newEvent = { ...ev, id: Date.now() };
    setEvents((prev) => [...prev, newEvent]);
    return newEvent;
  };
// Update an existing event by id
  const updateEvent = (updated) => {
    setEvents((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  };
// Delete an event by id
  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };
// Provide events and functions to all child components
  return (
    <EventContext.Provider
      value={{ events, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventContext.Provider>
  );
}
