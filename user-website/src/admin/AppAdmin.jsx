import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Testimonials from "./pages/Testimonials";
import Messages from "./pages/Messages";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function AppAdmin() {
  return (
    <Routes>
      {/* 🔑 Auth Routes */}
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />

      {/* 🔑 Dashboard + Other Pages */}
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="services" element={<Services />} />
      <Route path="portfolio" element={<Portfolio />} />
      <Route path="testimonials" element={<Testimonials />} />
      <Route path="messages" element={<Messages />} />
    </Routes>
  );
}
