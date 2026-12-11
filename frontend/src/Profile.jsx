import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Logout.css";

// React dev mode mein effect 2 baar chalta hai.
// Isliye refresh request ek hi baar bhejte hain.
let pending = null;

function refreshAccessToken() {
  if (!pending) {
    pending = fetch("/api/auth/refresh_token")
      .then((res) => (res.ok ? res.json() : null))
      .finally(() => (pending = null));
  }
  return pending;
}

export default function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const token = await refreshAccessToken();
        if (!token) return navigate("/login");

        const res = await fetch("/api/auth/get-me", {
          headers: { Authorization: `Bearer ${token.accessToken}` }
        });
        if (!res.ok) return navigate("/login");

        const data = await res.json();
        setUser(data.user);
      } catch {
        setError("Something went wrong");
      }
    };

    loadUser();
  }, [navigate]);

  const logout = async (url) => {
    const res = await fetch(url);
    if (!res.ok) return setError("Logout failed");
    navigate("/login");
  };

  if (error) {
    return (
      <div className="profile-page">
        <p className="profile-card error">{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-page">
        <p className="profile-card">Loading...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>Welcome, {user.username}</h1>
        <p>{user.email}</p>

        <button className="logout-btn" onClick={() => logout("/api/auth/logout")}>
          Logout
        </button>

        <button className="logout-all-btn" onClick={() => logout("/api/auth/logout_all")}>
          Logout from all devices
        </button>
      </div>
    </div>
  );
}