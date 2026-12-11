
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./VerifyOtp.css";

export default function VerifyOtp() {
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/verify_email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: otp.trim() })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid OTP");
        return;
      }

      navigate("/login");

    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verify-page">

      <form className="verify-card" onSubmit={handleSubmit}>

        <div className="verify-icon">
          ✉
        </div>

        <div className="verify-heading">
          <h1>Verify your email</h1>
          <p>
            We've sent a verification code to your email.
            Enter the code below to verify your account.
          </p>
        </div>

        <div className="verify-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="verify-group">
          <label>Verification Code</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="Enter 6 digit OTP"
            value={otp}
            maxLength={6}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, ""))
            }
            required
          />
          <small>Enter the 6-digit code sent to your email.</small>
        </div>

        {error && (
          <p className="verify-error">{error}</p>
        )}

        <button
          type="submit"
          className="verify-btn"
          disabled={loading}
        >
          {loading ? "Verifying..." : "Verify Email"}
        </button>

        <div className="verify-footer">
          Having trouble? Check your email inbox.
        </div>

      </form>

    </div>
  );
}
