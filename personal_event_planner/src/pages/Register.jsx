import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

// Registration page component
export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
  });
// Update form state on input change
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
// Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
// Check required fields
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.username.trim() ||
      !form.password
    )
      return alert("Please fill all fields");
// Validate email format
    if (!validateEmail(form.email)) return alert("Invalid email format");
// Load existing users from localStorage
    const raw = localStorage.getItem("pep_users");
    const users = raw ? JSON.parse(raw) : [];
// Check for duplicate username
    if (users.some((u) => u.username === form.username))
      return alert("Username already taken");
// Add new user to localStorage
    users.push({
      name: form.name.trim(),
      email: form.email.trim(),
      username: form.username.trim(),
      password: form.password,
    });
    localStorage.setItem("pep_users", JSON.stringify(users));
// Inform user and redirect to login
    alert("Registration successful — please log in");
    navigate("/");
  };

  return (
    <div className="app-container py-4">
      <Card>
        <Card.Body>
          <Card.Title>Register</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-2">
              <Form.Label>Full name</Form.Label>
              <Form.Control
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Form.Group>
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
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Button type="submit">Create account</Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
