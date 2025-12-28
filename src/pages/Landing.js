import "./landing.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Landing() {
  const navigate = useNavigate();

  const email = "mohammad@gmail.com";
  const pass = "12345";

  const [emailError, setEmailError] = useState("");
  const [passError, setPassError] = useState("");

  const Clicked = (event) => {
    event.preventDefault();

    const User_Email = event.target.email.value.trim();
    const User_pass = event.target.pass.value.trim();

    setEmailError("");
    setPassError("");

    if (User_Email === email && User_pass === pass) {
      navigate("/Dashboard");
    } else if (User_Email !== email) {
      setEmailError("This email is not registered");
    } else {
      setPassError("Incorrect password");
    }
  };

  return (
    <div className="landing-page">
      <div className="login-Box">
        <h1 className="login-Box-header">CRUD OPERATION</h1>
        <h5 className="login-Box-h">SIGN IN</h5>
        <p className="login-Box-p">
          Enter Your Credentials to access your account
        </p>

        <form name="form" onSubmit={Clicked}>
          <div className="email-input">
            <p>Email</p>
            <input
              placeholder="Enter Your Email"
              type="email"
              name="email"
              className={emailError ? "input-error" : ""}
              onChange={() => setEmailError("")}
            />
            {emailError && <span className="error-text">{emailError}</span>}
          </div>

          <div className="password-input">
            <p>Password</p>
            <input
              placeholder="Enter Your Password"
              type="password"
              name="pass"
              className={passError ? "input-error" : ""}
              onChange={() => setPassError("")}
            />
            {passError && <span className="error-text">{passError}</span>}
          </div>

          <button className="signin-btn" type="submit">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
