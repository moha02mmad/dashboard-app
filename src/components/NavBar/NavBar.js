import { FaBell, FaArrowLeft } from "react-icons/fa";
import "./NavBar.css";
import { useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  return (
    <div className="NavBar">
      <button
        className="BackIcon"
        onClick={() => {
          navigate("/Dashboard");
        }}
      >
        <FaArrowLeft />
      </button>

      <div className="Nav-right">
        <input type="search" class="search-input" placeholder="Search... " />

        <button className="BackIcon">
          <FaBell />
        </button>
      </div>
    </div>
  );
}
