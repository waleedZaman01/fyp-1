import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    totalServices: 0,
    portfolioItems: 0,
    newMessages: 0,
  });
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setDashboardData({
        totalServices: 6,   
        portfolioItems: 12, 
        newMessages: 4,  
      });
      setIsAnimating(true);
    }, 500);
  }, []); 

  const dashboardCards = [
    {
      title: "Total Services",
      value: dashboardData.totalServices,
      color: "text-indigo-600",
      delay: "delay-100",
    },
    {
      title: "Portfolio Items",
      value: dashboardData.portfolioItems,
      color: "text-emerald-600",
      delay: "delay-200",
    },
    {
      title: "New Messages",
      value: dashboardData.newMessages,
      color: "text-rose-600",
      delay: "delay-300",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
      <Sidebar />
      <div className="flex-1 p-6 lg:p-10 transition-all duration-500">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 animate-fade-in">
          Admin Dashboard
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardCards.map((card, index) => (
            <div
              key={index}
              className={`bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-500 
                ${isAnimating ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} ${card.delay}`}
            >
              <h2 className="text-lg font-semibold mb-2 text-gray-700">
                {card.title}
              </h2>
              <p className={`text-5xl font-extrabold ${card.color}`}>
                {card.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}