import React from "react";
import { Card } from "react-bootstrap";

// Help page component: explains app usage for users
export default function Help() {
  return (
    <div className="app-container py-4">
      <Card>
        <Card.Body>
          <Card.Title>Help</Card.Title>
          <br />
          <h6>Navigation</h6>
          <p>
            The fixed header contains links to Dashboard, Add Event and Help.
            Use them to move around the app.
          </p>

          <h6>Register / Login</h6>
          <p>
            Create an account using the Register form (required fields: name, email, username, password).
            After registering, use the Login form to access your account.
            </p>

          <h6>Adding events</h6>
          <p>
            Navigate to the Add Event page from the Dashboard or the header. Required: name,
            date, time. Optional: location and description.
          </p>

          <h6>Edit & Delete</h6>
          <p>
            Click Edit to load an event into the quick-add form and update it.
            Click Delete to remove the event. 
          </p>

          </Card.Body>
      </Card>
    </div>
  );
}
