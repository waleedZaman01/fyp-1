import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ Contact form states
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("⏳ Sending...");

    try {
      const res = await fetch("http://localhost:8000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setForm({ name: "", email: "", message: "" }); // reset form
      } else {
        setStatus(`❌ Failed: ${data.error || data.message}`);
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setStatus("❌ Failed to send message. Try again.");
    }
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  };

  const services = [
    {
      title: "Wedding Planning",
      desc: "From intimate ceremonies to grand celebrations, we design every detail of your wedding with elegance and creativity.",
      img: "/images/wedding.webp",
      category: "wedding",
    },
    {
      title: "Corporate Events",
      desc: "We create impactful conferences, product launches, and business gatherings that leave lasting impressions.",
      img: "/images/lighting-design-decoration-corporate-events.webp",
      category: "corporate",
    },
    {
      title: "Birthday Parties",
      desc: "Make birthdays unforgettable with fun themes, unique décor, and engaging activities tailored for all ages.",
      img: "/images/bp1.webp",
      category: "birthday",
    },
  ];

  return (
    <div className="bg-gray-50 text-gray-900">

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-gray-900 backdrop-blur border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex h-16 items-center justify-between">
          <div className="text-xl font-bold text-yellow-200">Elegance Events</div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white">
            {[ "about", "services", "testimonials", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToId(section)}
                className="hover:text-pink-600 transition"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
            <Link to="/portfolio" className="hover:text-pink-600 transition">Portfolio</Link>
            {/* New: Admin Panel Link */}
            <Link to="/admin/login" className="px-3 py-1 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 transition-colors">
              Admin Panel
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 flex flex-col gap-2">
              {["hero", "about", "services", "testimonials", "contact"].map((section) => (
                <button key={section} onClick={() => scrollToId(section)} className="py-2 text-left">
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
              <Link to="/portfolio" className="py-2 text-left">Portfolio</Link>
              {/* New: Admin Panel Link in Mobile Menu */}
              <Link to="/admin/login" className="py-2 text-left text-yellow-500 font-bold">Admin Panel</Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative flex flex-col items-center justify-center text-center h-[70vh] sm:h-[75vh] w-full px-6 lg:px-8 overflow-hidden"
        style={{
          backgroundImage: 'url(/images/cover.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-3xl space-y-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg">
            We Plan <span className="text-yellow-300">Your Perfect Event</span>
          </h1>
          <p className="text-gray-100 text-base sm:text-lg drop-shadow">
            From weddings to corporate events, we create unforgettable experiences tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-white text-pink-700 font-medium shadow-lg hover:bg-gray-100 transition"
            >
              Get in Touch
            </a>
            <a
              href="#services"
              className="px-6 py-3 rounded-xl bg-yellow-400 text-gray-900 font-medium shadow-lg hover:bg-yellow-500 transition"
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 lg:px-8 max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-pink-600">About Us</h2>
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
          At <span className="font-semibold text-pink-600">Elegance Events</span>, we believe that every celebration should be unique and memorable. With years of expertise in event planning and design, our mission is to turn your vision into reality—blending creativity, elegance, and flawless execution.
        </p>
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
          From intimate weddings and joyful birthdays to high-profile corporate gatherings, we specialize in crafting experiences that leave lasting impressions. Our dedicated team handles every detail, ensuring a stress-free journey.
        </p>
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
          With a passion for perfection and a commitment to excellence, <span className="font-semibold text-pink-600">Elegance Events</span> is more than just an event planner—we are your partners in creating moments to cherish forever.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-100 px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-pink-600 mb-12">
          Our Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition cursor-pointer flex flex-col"
              onClick={() => navigate(`/portfolio?category=${service.category}`)}
            >
              <img src={service.img} alt={service.title} className="w-full h-56 object-cover rounded-t-2xl"/>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-pink-600 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base flex-1">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-pink-600 mb-12">
          Testimonials
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Sarah", review: "They made my wedding magical! Every detail was perfect." },
            { name: "Ahsaan", review: "Professional team, highly recommended." },
            { name: "Ayesha", review: "My daughter’s birthday was unforgettable." },
            { name: "Amir", review: "Handled our product launch with precision." },
            { name: "Fatima", review: "Stress-free planning and beautiful décor." },
            { name: "Ali", review: "Excellent communication and top-quality execution." }
          ].map((t, i) => (
            <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition flex flex-col">
              <p className="text-gray-600 italic text-sm sm:text-base flex-1">"{t.review}"</p>
              <p className="mt-3 font-semibold text-pink-600 text-sm sm:text-base">- {t.name}</p>
            </div>
          ))}
        </div>
      </section>

     {/* Contact Section */}
    <section
      id="contact"
      className="py-20 px-6 lg:px-8 max-w-3xl mx-auto text-center space-y-6"
    >
      <h2 className="text-3xl sm:text-4xl font-bold text-pink-600">
        Contact Us
      </h2>

      {/* ✅ Contact Form */}
      <form onSubmit={handleSubmit} className="space-y-4 mx-auto">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg h-32"
          required
        />
        <button className="px-6 py-3 rounded-xl bg-pink-600 text-white font-medium shadow hover:bg-pink-700 transition">
          Send Message
        </button>
      </form>

      {/* ✅ Status message */}
      {status && <p className="mt-4 text-sm text-gray-600">{status}</p>}

      {/* ✅ Google Map */}
      <div className="mt-8">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d425289.9905135528!2d72.75644339582654!3d33.61625094098397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6059515c3bdb02b6!2sIslamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1757353210170!5m2!1sen!2s"
          className="w-full h-64 sm:h-80 rounded-xl border"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>


      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Elegance Events</h3>
            <p className="text-sm sm:text-base">Creating unforgettable experiences for weddings, birthdays, and corporate events.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              {["hero", "about", "services", "testimonials", "contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link}`} className="hover:text-pink-500 transition">{link.charAt(0).toUpperCase() + link.slice(1)}</a>
                </li>
              ))}
              <li><Link to="/portfolio" className="hover:text-pink-500 transition">Portfolio</Link></li>
              {/* New: Admin Panel Link in Footer */}
              <li><Link to="/admin/login" className="hover:text-yellow-500 transition">Admin Panel</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Contact Info</h3>
            <p className="text-sm sm:text-base">📍 Islamabad, Pakistan</p>
            <p className="text-sm sm:text-base">📧 info@eleganceevents.com</p>
            <p className="text-sm sm:text-base">📞 +92 300 1234567</p>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} Elegance Events. All rights reserved.
        </div>
      </footer>
    </div>
  );
}