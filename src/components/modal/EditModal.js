import "./modal.css";
import { useState, useEffect } from "react";

export default function EditModal({ onClose, onSuccess, student }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    if (student) {
      setName(student.name || "");
      setEmail(student.email || "");
      setPhone(student.phone || "");
      setDate(student.date || "");
      setRole(student.role || "");
    }
  }, [student]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedStudent = {
      ...student,
      name,
      email,
      phone,
      date,
      role,
    };

    fetch(`http://localhost:5000/students/${student.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedStudent),
    })
      .then((res) => res.json())
      .then((updated) => {
        onSuccess(updated);
        onClose();
      });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h1 className="modal-header">Edit User</h1>

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Contact Number</label>
          <input
            type="number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <label>Date of Birth</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="">Select Option</option>
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
          </select>

          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="signin-btn">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
