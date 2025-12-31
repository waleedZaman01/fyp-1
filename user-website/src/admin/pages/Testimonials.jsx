import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const fetchTestimonials = () => {
      setTimeout(() => {
        setTestimonials([
          { id: 1, author: "Fahad Ali", text: "Elegance Events saved me more than I thought possible. Their team is a true lifesaver!" },
          { id: 2, author: "Fatima", text: "Exceptional service! I would highly recommend them for any event. They pay attention to every single detail." },
          { id: 3, author: "Nabila", text: "Professional and highly organized. My event was a huge success, thanks to their dedicated team." },
          { id: 4, author: "Anas", text: "Simply outstanding! Our company's annual conference was a flawless event because of their meticulous planning." },
          { id: 5, author: "Michael Johnson", text: "The team handled every challenge with grace. We'll definitely be using their services again." },
          { id: 6, author: "Asad Ali", text: "From the initial consultation to the final execution, everything was perfect. A truly memorable experience." },
        ]);
        setIsAnimating(true);
      }, 500);
    };
    fetchTestimonials();
  }, []);

  const handleAddOrUpdate = (testimonialData) => {
    if (currentTestimonial) {
      setTestimonials(testimonials.map(t => t.id === currentTestimonial.id ? { ...testimonialData, id: t.id } : t));
    } else {
      const newTestimonial = { ...testimonialData, id: Date.now() };
      setTestimonials([...testimonials, newTestimonial]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      setTestimonials(testimonials.filter(t => t.id !== id));
    }
  };

  const openModal = (testimonial = null) => {
    setCurrentTestimonial(testimonial);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentTestimonial(null);
  };

  const getCardColor = (index) => {
    const colors = ["bg-indigo-50", "bg-purple-50", "bg-teal-50"];
    return colors[index % colors.length];
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
      <Sidebar />
      <div className="flex-1 p-6 lg:p-10">
        <div className={`flex justify-between items-center mb-8 transform transition-all duration-700 ${isAnimating ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
          <h1 className="text-3xl font-bold text-white">Manage Testimonials</h1>
          <button
            onClick={() => openModal()}
            className="bg-purple-600 text-white px-5 py-2 rounded-lg shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Add New Testimonial
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.length > 0 ? (
            testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`p-6 rounded-2xl shadow-xl hover:shadow-2xl overflow-hidden transform hover:-translate-y-1 transition-all duration-500
                ${isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-95"} ${getCardColor(index)}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <blockquote className="text-gray-700 text-base italic mb-4 leading-relaxed">"{testimonial.text}"</blockquote>
                <p className="font-semibold text-right text-gray-600">- {testimonial.author}</p>
                <div className="mt-4 flex justify-end space-x-2">
                  <button onClick={() => openModal(testimonial)} className="text-sm font-medium text-purple-600 hover:text-purple-800 transition-colors">Edit</button>
                  <button onClick={() => handleDelete(testimonial.id)} className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">Delete</button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-white text-center col-span-full">No testimonials found. Add one to get started!</p>
          )}
        </div>
      </div>
      {isModalOpen && (
        <TestimonialModal
          onClose={closeModal}
          onSave={handleAddOrUpdate}
          testimonial={currentTestimonial}
        />
      )}
    </div>
  );
}

function TestimonialModal({ onClose, onSave, testimonial }) {
  const [author, setAuthor] = useState(testimonial?.author || "");
  const [text, setText] = useState(testimonial?.text || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (author && text) {
      onSave({ author, text });
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg transform transition-all scale-100 opacity-100 duration-300">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">{testimonial ? "Edit Testimonial" : "Add New Testimonial"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Author Name</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-colors"
              placeholder="e.g., Jane Doe"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Testimonial Text</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 h-24 transition-colors"
              placeholder="Enter the testimonial here..."
              required
            />
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors"
            >
              {testimonial ? "Update Testimonial" : "Save Testimonial"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}