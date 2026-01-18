import React, { useState } from "react";
import "./Login.css";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPass, setNewPass] = useState("");

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h2>Forgot Password</h2>
        <p className="sub-text"> OTP Verification</p>

        {step === 1 && (
          <>
            <input
              placeholder="Enter Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
                className="btn"
                onClick={() => {
                    const collegeEmailPattern = /^[a-zA-Z0-9._%+-]+@dce\.edu\.in$/;

                    if (!collegeEmailPattern.test(email)) {
                    alert("Use College Email ID");
                    return;
                    }

                    alert("OTP Sent");
                    setStep(2);
                }}
>
  Generate OTP
</button>

          </>
        )}

        {step === 2 && (
          <>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
            />

            <button
              className="btn"
              onClick={() => alert("Password Reset Successful")}
            >
              Reset Password
            </button>
          </>
        )}
      </div>
    </div>
  );
}
