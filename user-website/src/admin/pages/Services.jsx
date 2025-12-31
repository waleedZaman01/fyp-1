import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const initialServices = [
  { id: 1, title: "Wedding Planning", description: "From intimate ceremonies to grand celebrations, we design every detail of your wedding with elegance and creativity." },
  { id: 2, title: "Corporate Events", description: "We create impactful conferences, product launches, and business gatherings that leave lasting impressions." },
  { id: 3, title: "Birthday Parties", description: "Make birthdays unforgettable with fun themes, unique décor, and engaging activities tailored for all ages." },
  { id: 4, title: "Social Gatherings", description: "Whether it's a family reunion or a cocktail party, we handle all the logistics to ensure a stress-free experience." },
  { id: 5, title: "Charity Galas", description: "Our team helps you organize powerful and memorable fundraising events that inspire guests to give." },
  { id: 6, title: "Festival Management", description: "We provide comprehensive planning and execution for large-scale festivals and public events." },
];

export const getServicesData = () => initialServices;

export default function Services() {
  const [services, setServices] = useState(getServicesData());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentService, setCurrentService] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  const handleAddOrUpdate = (serviceData) => {
    if (currentService) {
      setServices(services.map(s => s.id === currentService.id ? { ...serviceData, id: s.id } : s));
    } else {
      const newService = { ...serviceData, id: Date.now() };
      setServices([...services, newService]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      setServices(services.filter(s => s.id !== id));
    }
  };

  const openModal = (service = null) => {
    setCurrentService(service);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentService(null);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
      <Sidebar />
      <div className="flex-1 p-6 lg:p-10">
        <div className={`flex justify-between items-center mb-8 transform transition-all duration-700 ${isAnimating ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
          <h1 className="text-3xl font-bold text-gray-900">Manage Services</h1>
          <button
            onClick={() => openModal()}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
          >
            Add New Service
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.length > 0 ? (
            services.map((service, index) => (
              <div
                key={service.id}
                className={`bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 ${isAnimating ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <h2 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h2>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex justify-end space-x-2 mt-4">
                  <button onClick={() => openModal(service)} className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors">Edit</button>
                  <button onClick={() => handleDelete(service.id)} className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">Delete</button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center col-span-full">No services found. Add one to get started!</p>
          )}
        </div>
      </div>
      {isModalOpen && (
        <ServiceModal
          onClose={closeModal}
          onSave={handleAddOrUpdate}
          service={currentService}
        />
      )}
    </div>
  );
}

function ServiceModal({ onClose, onSave, service }) {
  const [title, setTitle] = useState(service?.title || "");
  const [description, setDescription] = useState(service?.description || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && description) {
      onSave({ title, description });
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg transform transition-all scale-100 opacity-100 duration-300">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">{service ? "Edit Service" : "Add New Service"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition-colors"
              placeholder="e.g., Wedding Planning"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 h-24 transition-colors"
              placeholder="Provide a detailed description of the service."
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
              className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors"
            >
              {service ? "Update Service" : "Save Service"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}