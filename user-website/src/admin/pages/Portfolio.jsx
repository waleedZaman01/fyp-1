import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const initialPortfolio = [
  { id: 1, title: "Grand Wedding Ceremony", image: "https://img.freepik.com/free-photo/people-enjoying-burnt-orange-wedding_52683-121737.jpg?semt=ais_hybrid&w=740&q=80", description: "A beautifully planned and executed wedding with custom decor and themes." },
  { id: 2, title: "Annual Corporate Gala", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80", description: "Successfully managed a high-profile corporate gala with precise execution." },
  { id: 3, title: "Child's Birthday Bash", image: "https://thumbs.dreamstime.com/b/kids-celebrating-birthday-party-blowing-group-joyful-little-candles-cake-holidays-concept-48869522.jpg", description: "A fun and memorable birthday party with a custom superhero theme." },
  { id: 4, title: "Product Launch Event", image: "https://cdn.prod.website-files.com/64ad227a3e66387fc5d89320/661f6111486dd7b78954b200_product-launch-events-management-service.png", description: "A high-tech product launch with an immersive experience for guests." },
  { id: 5, title: "Festival of Lights", image: "https://i.natgeofe.com/n/7e33fdf8-c549-4cc6-99c2-a66bf6cad079/GettyImages-1778646120.jpg", description: "A cultural festival with a stunning display of lights and traditional art." },
  { id: 6, title: "College Graduation Party", image: "https://plus.unsplash.com/premium_photo-1713296255442-e9338f42aad8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3JhZHVhdGlvbiUyMHBhcnR5fGVufDB8fDB8fHww", description: "A celebratory event for graduates with food, music, and an after-party." },
];

export const getPortfolioData = () => initialPortfolio;

export default function Portfolio() {
  const [portfolioItems, setPortfolioItems] = useState(getPortfolioData());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  const handleAddOrUpdate = (itemData) => {
    if (currentItem) {
      setPortfolioItems(portfolioItems.map(item => item.id === currentItem.id ? { ...itemData, id: item.id } : item));
    } else {
      const newItem = { ...itemData, id: Date.now() };
      setPortfolioItems([...portfolioItems, newItem]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this portfolio item?")) {
      setPortfolioItems(portfolioItems.filter(item => item.id !== id));
    }
  };

  const openModal = (item = null) => {
    setCurrentItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentItem(null);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
      <Sidebar />
      <div className="flex-1 p-6 lg:p-10">
        <div className={`flex justify-between items-center mb-8 transform transition-all duration-700 ${isAnimating ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
          <h1 className="text-3xl font-bold text-gray-900">Manage Portfolio</h1>
          <button
            onClick={() => openModal()}
            className="bg-purple-600 text-white px-5 py-2 rounded-lg shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Add New Item
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {portfolioItems.length > 0 ? (
            portfolioItems.map((item, index) => (
              <div
                key={item.id}
                className={`bg-white rounded-xl shadow-xl hover:shadow-2xl overflow-hidden transform hover:-translate-y-1 transition-all duration-500 
                  ${isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110" />
                <div className="p-4">
                  <h2 className="text-xl font-bold text-gray-800">{item.title}</h2>
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  <div className="mt-4 flex justify-end space-x-2">
                    <button onClick={() => openModal(item)} className="text-sm font-medium text-purple-600 hover:text-purple-800 transition-colors">Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">Delete</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center col-span-full">No portfolio items found. Add one to get started!</p>
          )}
        </div>
      </div>
      {isModalOpen && (
        <PortfolioModal
          onClose={closeModal}
          onSave={handleAddOrUpdate}
          item={currentItem}
        />
      )}
    </div>
  );
}

function PortfolioModal({ onClose, onSave, item }) {
  const [title, setTitle] = useState(item?.title || "");
  const [description, setDescription] = useState(item?.description || "");
  const [image, setImage] = useState(item?.image || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && description && image) {
      onSave({ title, description, image });
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg transform transition-all scale-100 opacity-100 duration-300">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">{item ? "Edit Portfolio Item" : "Add New Item"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-colors"
              placeholder="e.g., Grand Wedding Ceremony"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 h-24 transition-colors"
              placeholder="Describe the project details."
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Image URL</label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-colors"
              placeholder="https://example.com/image.jpg"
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
              {item ? "Update Item" : "Save Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}