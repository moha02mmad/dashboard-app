import "./students.css";
import SideBar from "../components/SideBar/SideBar";
import NavBar from "../components/NavBar/NavBar";
import { useState, useEffect } from "react";
import AddModal from "../components/modal/AddModal";
import EditModal from "../components/modal/EditModal";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function Students() {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
      });
  }, []);

  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/students/${id}`, {
      method: "DELETE",
    }).then(() => {
      setData((prev) => prev.filter((item) => item.id !== id));
    });
  };

  const handleAddSuccess = (newStudent) => {
    setData((prev) => [...prev, newStudent]);
  };

  const handleEditSuccess = (updatedStudent) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === updatedStudent.id ? updatedStudent : item
      )
    );
  };

  const image = "/user-photo.png";
  return (
    <div className="students-page">
      <div className="leftside">
        <SideBar />
      </div>

      <div className="rightside">
        <div className="student-navBar">
          <NavBar />
        </div>

        <div className="secondNav">
          <h2>students list</h2>
          <div className="secondNav-right">
            <button className="add-new-button" onClick={() => setIsOpen(true)}>
              ADD NEW STUDENT
            </button>
          </div>
        </div>

        <div className="users-table">
          <table className="table">
            <thead>
              <tr>
                <th>image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Date Of Admission</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {data.map((user) => (
                <tr key={user.id}>
                  <td>
                    <img
                      src="/user-photo.png"
                      alt="no photo "
                      className="Userphoto"
                    />
                  </td>

                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.date}</td>
                  <td>{user.role}</td>
                  <td className="actions">
                    <FaEdit
                      className="icon edit-icon"
                      onClick={() => handleEdit(user)}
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
          onClose={() => setIsOpen(false)}
          onSuccess={handleAddSuccess}
        />
      )}

      {editingStudent && (
        <EditModal
          student={editingStudent}
          onClose={() => setEditingStudent(null)}
          onSuccess={handleEditSuccess}
        />
      )}
    </div>
  );
}
