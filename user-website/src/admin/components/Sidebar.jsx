import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

// SVG Icons for Nav Items
const NavIcon = ({ name }) => {
  switch (name) {
    case "Dashboard":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="9" />
          <rect x="14" y="3" width="7" height="5" />
          <rect x="14" y="12" width="7" height="9" />
          <rect x="3" y="16" width="7" height="5" />
        </svg>
      );
    case "Services":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      );
    case "Portfolio":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M12 11h.01" />
          <path d="M16.5 7.5L12 12L7.5 7.5" />
        </svg>
      );
    case "Testimonials":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      );
    case "Messages":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 17H2c0-2 1.5-3 2.5-3h15c1 0 2.5 1 2.5 3z" />
          <path d="M12 3c-1-1-2-2-3-2c-2 0-3 1.5-3 4s1 4 3 4s3-1 3-2.5" />
        </svg>
      );
    case "Logout":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
        </svg>
      );
    default:
      return null;
  }
};

export default function Sidebar() {
  const location = useLocation();
  const [isMounted, setIsMounted] = useState(false);

  // Trigger animation on component mount
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const navItems = [
    { path: "/admin/dashboard", name: "Dashboard" },
    { path: "/admin/services", name: "Services" },
    { path: "/admin/portfolio", name: "Portfolio" },
    { path: "/admin/testimonials", name: "Testimonials" },
    { path: "/admin/messages", name: "Messages" },
  ];

  return (
    <div className={`w-64 bg-gray-900 text-gray-300 p-6 space-y-6 flex flex-col min-h-screen transform transition-transform duration-500 ease-in-out ${isMounted ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex-shrink-0 flex items-center mb-4">
        <span className="text-white text-2xl font-bold">Admin Panel</span>
      </div>
      <nav className="flex-1">
        <ul>
          {navItems.map((item) => (
            <li key={item.path} className="mb-2">
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-lg transition-colors duration-200 font-medium space-x-3 ${
                  location.pathname === item.path ? "bg-indigo-600 text-white shadow-lg" : "hover:bg-gray-800 hover:text-white"
                }`}
              >
                <NavIcon name={item.name} />
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {/* Logout Link */}
      <div className="mt-auto border-t border-gray-700 pt-4">
        <Link 
          to="/admin/login" 
          className="flex items-center p-3 rounded-lg text-red-400 hover:bg-gray-800 hover:text-red-500 transition-colors duration-200 font-medium space-x-3"
        >
          <NavIcon name="Logout" />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
}