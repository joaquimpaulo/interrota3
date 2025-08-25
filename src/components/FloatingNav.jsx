import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const FloatingNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [active, setActive] = useState(location.pathname);

  const navItems = [
    { label: "Home", path: "/mainmenu", icon: "/images/home.png" },
    { label: "Bilhetes", path: "/mytickets", icon: "/images/ticket.png" },
    { label: "Sobre Nós", path: "/settings", icon: "/images/info.png" },
  ];

  const handleClick = (path) => {
    setActive(path);
    navigate(path);
  };

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-2/3 max-w-lg bg-white/80 backdrop-blur-md rounded-full shadow-xl border border-[#27A614]/40 flex justify-around px-1 py-1 z-50">
      {navItems.map((item, index) => (
        <button
          key={index}
          onClick={() => handleClick(item.path)}
          className={`flex w-52 flex-col items-center justify-center p-2 rounded-full transition-colors ${
            active === item.path
              ? "bg-[#27A614] text-white"
              : "text-[#27A614] hover:bg-[#27A614]/20"
          }`}
        >
          <img
            src={item.icon}
            alt={item.label}
            className={`h-6 w-6 mb-1 ${
              active === item.path ? "filter brightness-0 invert" : ""
            }`}
          />
          <span className="text-xs">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default FloatingNav;
