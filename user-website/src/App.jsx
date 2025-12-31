// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import AppAdmin from "./admin/AppAdmin.jsx"; // AppAdmin.jsx ko import karein

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Website Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />

        {/* Admin Panel Routes */}
        <Route path="/admin/*" element={<AppAdmin />} />
      </Routes>
    </Router>
  );
}
