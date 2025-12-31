import { useState } from "react";
import { Link } from "react-router-dom";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [subFilter, setSubFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    // Weddings
    { title: "Mayoun Ceremony", category: "Weddings", subCategory: "Mayoun", img: "/images/mayoun1.jpg", price: "PKR 80,000 - 120,000" },
    { title: "Colorful Mehndi Night", category: "Weddings", subCategory: "Mehndi", img: "/images/mehndi1.jpg", price: "PKR 150,000 - 250,000" },
    { title: "Grand Barat", category: "Weddings", subCategory: "Barat", img: "/images/barat1.jpg", price: "PKR 300,000 - 500,000" },
    { title: "Elegant Walima", category: "Weddings", subCategory: "Walima", img: "/images/walima.webp", price: "PKR 250,000 - 400,000" },
    { title: "Bridal Shower", category: "Weddings", subCategory: "Bridal Shower", img: "/images/bs1.jpg", price: "PKR 70,000 - 120,000" },
    // Corporate
    { title: "Corporate Dinner", category: "Corporate", subCategory: "Dinner", img: "/images/cd1.jpg", price: "PKR 200,000 - 350,000" },
    { title: "Product Launch", category: "Corporate", subCategory: "Product Launch", img: "/images/pl1.jpg", price: "PKR 500,000 - 1,000,000" },
    { title: "Annual Business Conference", category: "Corporate", subCategory: "Conference", img: "/images/cr1.jpg", price: "PKR 800,000 - 1,500,000" },
    // Birthdays
    { title: "Themed Party - Superheroes", category: "Birthdays", subCategory: "Themed Parties", img: "/images/sht1.jpg", price: "PKR 50,000 - 100,000" },
    { title: "Kids Birthday Fun", category: "Birthdays", subCategory: "Kids Birthday", img: "/images/kbp.jpg", price: "PKR 40,000 - 80,000" },
    { title: "Birthday Dinner Party", category: "Birthdays", subCategory: "Dinner Parties", img: "/images/dp1.jpg", price: "PKR 70,000 - 150,000" },
  ];

  const subCategories = {
    Weddings: ["All", "Mayoun", "Mehndi", "Barat", "Walima", "Bridal Shower"],
    Corporate: ["All", "Dinner", "Product Launch", "Conference"],
    Birthdays: ["All", "Themed Parties", "Kids Birthday", "Dinner Parties"],
  };

  const filteredProjects = projects.filter((p) => {
    if (filter === "All") return true;
    if (subFilter === "All") return p.category === filter;
    return p.category === filter && p.subCategory === subFilter;
  });

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-gray-900 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <div className="text-xl font-bold text-pink-600">Elegance Events</div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white">
            <Link to="/" className="hover:text-pink-600">Home</Link>
            <a href="#footer" className="hover:text-pink-600">Contact</a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 flex flex-col gap-2">
              <Link to="/" className="py-2">Home</Link>
              <Link to="/portfolio" className="py-2">Portfolio</Link>
              <a href="#footer" className="py-2">Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* Portfolio Section */}
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-pink-600 mb-10">
          Our Portfolio
        </h2>

        {/* Main Filter */}
        <div className="flex justify-center gap-4 mb-6 flex-wrap">
          {["All", "Weddings", "Corporate", "Birthdays"].map((cat) => (
            <button
              key={cat}
              onClick={() => { setFilter(cat); setSubFilter("All"); }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${filter === cat ? "bg-pink-600 text-white shadow" : "bg-white border hover:bg-gray-100"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sub-Filter */}
        {filter !== "All" && subCategories[filter] && (
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {subCategories[filter].map((sub) => (
              <button
                key={sub}
                onClick={() => setSubFilter(sub)}
                className={`px-4 py-1.5 rounded-lg text-sm transition ${subFilter === sub ? "bg-pink-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProjects.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden transition">
              <img src={project.img} alt={project.title} className="w-full h-48 sm:h-56 object-cover"/>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-pink-600">{project.title}</h3>
                <p className="text-sm text-gray-500">{project.category} → {project.subCategory}</p>
                <p className="text-sm font-medium text-gray-700 mt-2">{project.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer id="footer" className="bg-gray-900 text-gray-300 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Elegance Events</h3>
            <p className="text-sm">
              Creating unforgettable experiences for weddings, birthdays, and corporate events.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-pink-500">Home</Link></li>
              <li><Link to="/portfolio" className="hover:text-pink-500">Portfolio</Link></li>
              <li><a href="#footer" className="hover:text-pink-500">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Contact Info</h3>
            <p className="text-sm">📍 Islamabad, Pakistan</p>
            <p className="text-sm">📧 info@eleganceevents.com</p>
            <p className="text-sm">📞 +92 300 1234567</p>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} Elegance Events. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
