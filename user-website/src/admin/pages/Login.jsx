import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/admin/login", formData);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token); // ✅ JWT save
        setMessage("✅ Login successful! Redirecting...");
        setTimeout(() => navigate("/admin/dashboard"), 1500);
      }
    } catch (err) {
      setMessage(err.response?.data?.error || "❌ Invalid credentials");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen p-4 bg-cover bg-center"
      style={{
        backgroundImage: "url(/images/cover.jpg)",
      }}
    >
      <div
        className={`relative p-8 rounded-2xl shadow-2xl w-full max-w-sm transform transition-all duration-1000 ease-out 
          ${isAnimating ? "scale-100 opacity-100" : "scale-95 opacity-0"}
          backdrop-filter backdrop-blur-xl bg-white bg-opacity-10 border border-gray-200 border-opacity-30`}
      >
        <div className="text-center text-black">
          <h1 className="text-4xl font-extrabold mb-2 text-shadow-lg">
            Welcome <span className="text-yellow-300">Back!</span>
          </h1>
          <p className="text-white text-opacity-80 mb-6">Sign in to your dashboard.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-white text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white bg-opacity-20 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="Admin Email"
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white bg-opacity-20 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="********"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-black text-2xl font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            Sign In
          </button>
        </form>

        {message && <p className="text-center mt-4 text-white">{message}</p>}

        <div className="mt-6 text-center">
          <p className="text-sm text-white text-opacity-80">
            Don’t have an account?{" "}
            <button
              onClick={() => navigate("/admin/register")}
              className="text-yellow-300 font-semibold hover:underline"
            >
              Signup
            </button>
          </p>
        </div>
                <div className="mt-4 text-center"> <button onClick={() => navigate("/")} className="text-black text-opacity-70 hover:text-white transition-colors text-sm" > ← Go back to Home </button> </div>

      
      </div>
    </div>
  );
}
