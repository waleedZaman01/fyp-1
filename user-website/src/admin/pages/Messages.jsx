import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const initialMessages = [
  { id: 1, name: "Ali Khan", email: "ali@example.com", message: "Hello, I would like to get a quote for a new website. Can you provide more details on your packages?", status: "new" },
  { id: 2, name: "Sara Ahmed", email: "sara@example.com", message: "Do you offer SEO services for e-commerce? I'm looking to improve my store's organic reach.", status: "read" },
  { id: 3, name: "Zainab Malik", email: "zainab@example.com", message: "We're planning a corporate event and need an event management team. Are you available for a consultation next week?", status: "new" },
  { id: 4, name: "Bilal Hussain", email: "bilal@example.com", message: "I'm interested in your branding services. Could you send me some of your previous work examples?", status: "archived" },
];

export const getMessagesData = () => initialMessages;

export default function Messages() {
  const [messages, setMessages] = useState(getMessagesData());
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  const handleMarkAsRead = (id) => {
    setMessages(messages.map(msg => msg.id === id ? { ...msg, status: "read" } : msg));
  };

  const handleArchive = (id) => {
    setMessages(messages.map(msg => msg.id === id ? { ...msg, status: "archived" } : msg));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to permanently delete this message?")) {
      setMessages(messages.filter(msg => msg.id !== id));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "bg-red-500";
      case "read":
        return "bg-green-500";
      case "archived":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
      <Sidebar />
      <div className="flex-1 p-6 lg:p-10">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 animate-fade-in">Client Messages</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {messages.length > 0 ? (
            messages.map((message, index) => (
              <div
                key={message.id}
                className={`bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl overflow-hidden transform hover:-translate-y-1 transition-all duration-500
                ${isAnimating ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-800">{message.name}</h2>
                  <span className={`text-xs text-white font-medium px-2 py-1 rounded-full ${getStatusColor(message.status)}`}>
                    {message.status.charAt(0).toUpperCase() + message.status.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2 font-medium">{message.email}</p>
                <p className="text-gray-700 text-sm italic mb-4">"{message.message}"</p>
                <div className="mt-4 flex flex-wrap justify-end space-x-2">
                  {message.status === "new" && (
                    <button
                      onClick={() => handleMarkAsRead(message.id)}
                      className="text-sm font-medium text-green-600 hover:text-green-800 transition-colors"
                    >
                      Mark as Read
                    </button>
                  )}
                  {message.status !== "archived" && (
                    <button
                      onClick={() => handleArchive(message.id)}
                      className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      Archive
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(message.id)}
                    className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center col-span-full">No messages found.</p>
          )}
        </div>
      </div>
    </div>
  );
}