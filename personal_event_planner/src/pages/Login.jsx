import React, { useContext, useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

// Login page component
export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(UserContext);
  const [form, setForm] = useState({ username: "", password: "" });
// Update form state on input change
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
// Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
// Simple local authentication using users from localStorage
    const raw = localStorage.getItem("pep_users");
    const users = raw ? JSON.parse(raw) : [];
    const found = users.find(
      (u) => u.username === form.username && u.password === form.password
    );
    if (!found) return alert("Invalid username or password"); // Show alert if login fails
// Log in the user via context and navigate to dashboard
    login({ name: found.name, email: found.email, username: found.username });
    navigate("/dashboard");
  };

  return (
    <div className="app-container py-4">
      <Card>
        <Card.Body>
          <Card.Title>Login</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-2">
              <Form.Label>Username</Form.Label>
              <Form.Control
                name="username"
                value={form.username}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <div className="d-flex gap-2">
              <Button type="submit">Login</Button>
              <Button variant="outline-secondary" as={Link} to="/register">
                Register
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
