import React, { useState } from "react";
import "./Login.css";

export default function Signup() {
  const [data, setData] = useState({
    email: "",
    pass: "",
    confirm: ""
  });

  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const handle = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    setError("");
    setOk("");

    if (!data.email || !data.pass || !data.confirm)
      return setError("All fields are required");

    // College email validation
    const collegeEmailPattern = /^[a-zA-Z0-9._%+-]+@dce\.edu\.in$/;
    if (!collegeEmailPattern.test(data.email))
      return setError("Use Official Email ID");

    if (data.pass !== data.confirm)
      return setError("Passwords do not match");

    if (data.pass.length < 6)
      return setError("Password must be at least 6 characters");

    setOk("Account Request Submitted ");
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h2>New User Registration</h2>

        <input
          name="email"
          placeholder="College Email ID"
          onChange={handle}
        />

        <input
          name="pass"
          type="password"
          placeholder="New Password"
          onChange={handle}
        />

        <input
          name="confirm"
          type="password"
          placeholder="Confirm Password"
          onChange={handle}
        />

        {error && <p className="error">{error}</p>}
        {ok && <p className="success">{ok}</p>}

        <button className="btn" onClick={handleSignup}>
          Sign Up
        </button>
      </div>
    </div>
  );
}
