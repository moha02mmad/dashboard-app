import "./SideBar.css";
import { useNavigate, NavLink } from "react-router-dom";

import {
  FaHome,
  FaBookmark,
  FaGraduationCap,
  FaDollarSign,
  FaFileAlt,
  FaSlidersH,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="Bar">
      <span className="headerSpan">
        <b className="login-Box-header">CRUD OPERATION</b>
      </span>

      <div className="SideHeader">
        <img src="/user-photo.png" alt="no photo " className="photo" />

        <h5>mohammad abusaad</h5>

        <p className="name">admin</p>
      </div>

      <div className="Buttonsfather">
        <div className="firstButtons">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "active-button" : "")}
          >
            <FaHome className="icon" /> Home{" "}
          </NavLink>

          <button>
            <FaBookmark className="icon" />
            Course
          </button>

          <NavLink
            to="/students"
            className={({ isActive }) => (isActive ? "active-button" : "")}
          >
            <FaGraduationCap className="icon" />
            Users
          </NavLink>
          <button>
            <FaDollarSign className="icon" />
            payments
          </button>
          <button>
            <FaFileAlt className="icon" />
            Report
          </button>
          <button>
            <FaSlidersH className="icon" />
            Settings
          </button>
        </div>

        <div className="secondButtons">
          <button
            onClick={() => {
              navigate("/");
            }}
          >
            <FaSignOutAlt className="icon" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
