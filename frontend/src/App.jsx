import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./Register";
import VerifyOtp from "./VerifyOtp";
import Login from "./Login";
import Profile from "./Profile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/verify" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}