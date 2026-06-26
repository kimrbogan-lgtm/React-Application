import React, { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";

// EventForm component is used for adding or editing events
export default function EventForm({
  initial = null,
  onSubmit,
  onCancel,
  submitLabel = "Save",
}) {
// form state for all event fields
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    description: "",
  });

  useEffect(() => {
    if (initial) setForm({ ...initial });
  }, [initial]);
// update form state on input change
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
// basic validation
    if (!form.name.trim()) return alert("Event name is required");
    if (!form.date) return alert("Date is required");
    if (!form.time) return alert("Time is required");

    onSubmit(form);
// clear only when adding new (not when editing)
    if (!initial)
      setForm({ name: "", date: "", time: "", location: "", description: "" });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2" controlId="evName">
        <Form.Label>Event name</Form.Label>
        <Form.Control
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
      </Form.Group>

      <div className="row">
        <div className="col-md-6">
          <Form.Group className="mb-2" controlId="evDate">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </div>
        <div className="col-md-6">
          <Form.Group className="mb-2" controlId="evTime">
            <Form.Label>Time</Form.Label>
            <Form.Control
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </div>
      </div>

      <Form.Group className="mb-2" controlId="evLocation">
        <Form.Label>Location</Form.Label>
        <Form.Control
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location"
        />
      </Form.Group>

      <Form.Group className="mb-2" controlId="evDescription">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </Form.Group>

      <div className="d-flex gap-2">
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </Form>
  );
}
