import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";


export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

   const handleLogin = () => {
     if (!email || !pass) return setError("All fields are required");

     if (!email.endsWith("@dce.edu.in"))
         return setError("Use College Email ID");

  setError("");
  alert("Login Successful");
};
  return (
    <div className="auth-bg">
      <div className="auth-card">
        <img 
             src="/dce_logo.png" 
             alt="logo" 
             width={90}
             style={{ 
                    borderRadius: "50%",
                    border: "3px solid white"
                }}
/>


        <h1 className="auth-title">DCE Smart Mess</h1>
        <h2 className="sub-text">Portal Login</h2>

        <input
          type="email"
          placeholder="Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div style={{ position: "relative" }}>
          <input
            type={show ? "text" : "password"}
            placeholder="Enter Password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          <span
            style={{ position: "absolute", right: 0, top: 10, cursor: "pointer" }}
            onClick={() => setShow(!show)}
          >

    
          </span>
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn" onClick={handleLogin}>
          Sign In
        </button>

        <p className="link" onClick={() => navigate("/forgot")}>
          Forgot Password?
        </p>

        <p className="link" onClick={() => navigate("/signup")}>
          New User? Sign Up
        </p>
      </div>
    </div>
  );
}
