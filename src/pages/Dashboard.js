import SideBar from "../components/SideBar/SideBar";
import Card from "../components/Card/Card";
import "./dashboard.css";
import NavBar from "../components/NavBar/NavBar";
import { FiUser } from "react-icons/fi";
import { PiStudent } from "react-icons/pi";
import { BsBookmark } from "react-icons/bs";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  const studentsCount = data.filter((item) => item.role === "student").length;
  const teachersCount = data.filter((item) => item.role === "teacher").length;
  const usersCount = data.length;

  return (
    <div className="dashboard-page">
      <div className="left-side">
        <SideBar />
      </div>

      <div className="rightSide">
        <div className="NavbarSide">
          <NavBar />
        </div>

        <div className="dashboard-Cards">
          <Card
            text="students"
            // color="#F0F9FF"
            icon={PiStudent}
            isFirst="true"
            value={studentsCount}
          />

          <Card
            text="teachers"
            // color="#af1f78ff"
            icon={BsBookmark}
            isSecond="true"
            value={teachersCount}
          />

          <Card
            text="users"
            islinear="true"
            // color="#FEAF00"
            // color2="#F8D442"
            icon={FiUser}
            value={usersCount}
          />
        </div>
      </div>
    </div>
  );
}
