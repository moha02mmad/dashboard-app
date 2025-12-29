// import "./modal.css";

// import { useState } from "react";

// export default function AddModal({ onClose, onSuccess }) {
//   //   const [id, setId] = useState("");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [date, setDate] = useState("");
//   const [role, setRole] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newStudent = {
//       id: Date.now(),
//       name,
//       email,
//       phone,
//       date,
//       role,
//     };

//     fetch("http://localhost:5000/students", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(newStudent),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         onSuccess(data);
//         onClose();
//       });

//   };

//   return (
//     <div className="modal-overlay" onClick={onClose}>
//       <div className="modal-box" onClick={(e) => e.stopPropagation()}>
//         <span className="header">
//           <h1 className="modal-header">Create User</h1>
//         </span>

//         <form onSubmit={handleSubmit}>
//           <label>Name</label>
//           <input
//             type="text"
//             placeholder="Enter Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />

//           <label>Email</label>
//           <input
//             type="email"
//             value={email}
//             placeholder="Enter emaill"
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />

//           <label>Contact Number</label>
//           <input
//             type="number"
//             placeholder="Enter phone number"
//             onChange={(e) => setPhone(e.target.value)}
//             required
//           />

//           <label>Date of Birth</label>
//           <input
//             type="date"
//             placeholder="Enter date"
//             onChange={(e) => setDate(e.target.value)}
//             required
//           />

//           <label>Role (Teacher / Learner)</label>
//           <select onChange={(e) => setRole(e.target.value)} required>
//             <option value="">Select Option</option>
//             <option value="teacher">Teacher</option>
//             <option value="student">Student</option>
//           </select>

//           <div className="modal-actions">
//             <button type="submit" className="signin-btn">
//               Sign In
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

import "./modal.css";
import { useState } from "react";

export default function AddModal({ onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newStudent = {
      name,
      email,
      phone,
      date,
      role,
    };

    try {
      await fetch("http://localhost:5000/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent),
      });

      onClose();
    } catch (error) {
      console.error("Failed to add student:", error);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h1 className="modal-header">Create User</h1>

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Contact Number</label>
          <input
            type="number"
            placeholder="Enter phone number"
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
            <button type="submit" className="signin-btn">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
