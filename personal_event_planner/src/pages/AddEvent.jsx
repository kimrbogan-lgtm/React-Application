import React, { useContext, useEffect } from "react";
import { EventContext } from "../contexts/EventContext";
import { UserContext } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import { Card } from "react-bootstrap";
import EventForm from "../components/EventForm";

export default function AddEvent() {
  const { addEvent } = useContext(EventContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
// Redirect to login page if user is not logged in
  useEffect(() => {
    if (!user) navigate("/");
  }, [user]);
// Handle form submission: add the event and navigate to dashboard
  const handleSubmit = (ev) => {
    addEvent(ev); // add event to context (and localStorage)
    navigate("/dashboard"); // go back to dashboard
  };

  return (
    <div className="app-container py-4">
      <Card>
        <Card.Body>
          <Card.Title>Add Event</Card.Title>
          <EventForm onSubmit={handleSubmit} />
        </Card.Body>
      </Card>
    </div>
  );
}
