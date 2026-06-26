import React, { useContext, useState, useEffect } from "react";
import { EventContext } from "../contexts/EventContext";
import { UserContext } from "../contexts/UserContext";
import { Card, Row, Col, Button } from "react-bootstrap";
import EventCard from "../components/EventCard";
import EventForm from "../components/EventForm";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user } = useContext(UserContext);
  const { events, addEvent, updateEvent, deleteEvent } =
    useContext(EventContext);
  const navigate = useNavigate();
  const [editing, setEditing] = useState(null);
// Redirect to login if no user is logged in
  useEffect(() => {
    if (!user) navigate("/");
  }, [user]);
// Add a new event
  const handleAdd = (form) => {
    addEvent(form);
  };
// Update an existing event
  const handleUpdate = (form) => {
    updateEvent(form);
    setEditing(null); // clear editing state after update
  };
// Delete an event with confirmation
  const handleDelete = (id) => {
    if (!confirm("Delete this event?")) return;
    deleteEvent(id);
  };
// Sort events by date + time for "upcoming" display
  const upcoming = [...events].sort((a, b) =>
    (a.date + a.time).localeCompare(b.date + b.time)
  );

  return (
    <div className="app-container py-4">
      <Row>
        <Col md={5} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>
                {editing ? "Edit Event" : "Quick add event"}
              </Card.Title>
              <EventForm
                initial={editing}
                onSubmit={
                  editing
                    ? handleUpdate
                    : (f) => {
                        handleAdd(f);
                      }
                }
                onCancel={() => setEditing(null)}
                submitLabel={editing ? "Update" : "Add event"}
              />
            </Card.Body>
          </Card>

          <Card className="mt-3">
            <Card.Body>
              <Card.Title>About</Card.Title>
              <p>
                Welcome{user ? `, ${user.name}` : ""}. Your events are stored in
                your browser's Local Storage and are scoped to your username.
              </p>
              <Button variant="link" onClick={() => navigate("/help")}>
                Open help
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={7}>
          <h5 className="mb-3">Upcoming events</h5>
          {upcoming.length === 0 && <p>No events — add one using the form.</p>}
          {upcoming.map((ev) => (
            <EventCard
              key={ev.id}
              ev={ev}
              onEdit={(e) => setEditing(e)}
              onDelete={handleDelete}
            />
          ))}
        </Col>
      </Row>
    </div>
  );
}
