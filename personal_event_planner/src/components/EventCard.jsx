import React from "react";
import { Card, Button } from "react-bootstrap";

// EventCard component displays a single event with Edit/Delete buttons
export default function EventCard({ ev, onEdit, onDelete }) {
  return (
    <Card className="mb-3 card-event">
      <Card.Body>
        <div className="d-flex justify-content-between">
          <div>
            <Card.Title>{ev.name}</Card.Title>
            <div className="event-meta">
              <div>
                {ev.date} • {ev.time}
              </div>
              <div>{ev.location}</div>
            </div>
          </div>
          <div className="text-end">
            <Button
              size="sm"
              variant="outline-primary"
              className="me-2"
              onClick={() => onEdit(ev)}
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="outline-danger"
              onClick={() => onDelete(ev.id)}
            >
              Delete
            </Button>
          </div>
        </div>
        {ev.description && (
          <Card.Text className="mt-2">{ev.description}</Card.Text>
        )}
      </Card.Body>
    </Card>
  );
}
