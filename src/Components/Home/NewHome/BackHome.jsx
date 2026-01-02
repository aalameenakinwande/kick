import React from "react";
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BackHome = () => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/"); // Navigate to homepage
  };

  return (
    <button
      onClick={goHome}
      className="fixed bottom-6 left-6 p-3 rounded-full bg-red-600 text-white shadow-lg hover:bg-black transition duration-300 z-50"
    >
      <Home size={20} />
    </button>
  );
};

export default BackHome;
