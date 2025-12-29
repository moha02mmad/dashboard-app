import "./students.css";
import SideBar from "../components/SideBar/SideBar";
import NavBar from "../components/NavBar/NavBar";
import { useState, useEffect } from "react";
import AddModal from "../components/modal/AddModal";
import EditModal from "../components/modal/EditModal";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function Students() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [data, setData] = useState([]);

  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/students");
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/students/${id}`, {
      method: "DELETE",
    });
    fetchStudents();
  };

  return (
    <div className="students-page">
      <div className="leftside">
        <SideBar />
      </div>

      <div className="rightside">
        <NavBar />

        <div className="secondNav">
          <h2>students list</h2>
          <button className="add-new-button" onClick={() => setIsOpen(true)}>
            ADD NEW STUDENT
          </button>
        </div>

        <div className="users-table">
          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Date</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {data.map((user) => (
                <tr key={user.id}>
                  <td>
                    <img src="/user-photo.png" className="Userphoto" />
                  </td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.date}</td>
                  <td>{user.role}</td>
                  <td className="actions">
                    <FaEdit
                      className="icon edit-icon"
                      onClick={() => setEditingStudent(user)}
                    />
                    <FaTrash
                      className="icon delete-icon"
                      onClick={() => handleDelete(user.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isOpen && (
        <AddModal
          onClose={() => {
            setIsOpen(false);
            fetchStudents();
          }}
        />
      )}

      {editingStudent && (
        <EditModal
          student={editingStudent}
          onClose={() => {
            setEditingStudent(null);
            fetchStudents();
          }}
        />
      )}
    </div>
  );
}
