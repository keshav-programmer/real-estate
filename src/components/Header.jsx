import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";

const Header = () => {
  const [mouse, setMouse] = useState({ x: -9999, y: -9999 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden relative"
      style={{
        backgroundImage: "url('src/assets/vu-anh-TiVPTYCG_3E-unsplash.jpg')",
        position: "relative",
      }}
    >
      {/* Circular filter area */}
      <div
        style={{
          position: "fixed",
          left: mouse.x - 200,
          top: mouse.y - 200,
          width: 400,
          height: 400,
          pointerEvents: "none",
          zIndex: 2,
          borderRadius: "50%",
          filter: "saturate(0)",
          backdropFilter: "saturate(0)",
          WebkitBackdropFilter: "saturate(0)",
          background: "rgba(0,0,0,0)", // transparent
          boxShadow: "0 0 0 400px rgba(0,0,0,0)", // force backdrop filter area
        }}
      />
      <Navbar />
      <div className="container mx-auto text-center py-4 px-6 md:px-20 lg:px-32 text-white relative z-10">
        <h2 className="text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20">
          Explore homes thats fit in your dreams
        </h2>
        <div className="space-x-6 mt-16">
          <a href="#Projects" className="border border-white px-8 py-3 rounded">
            Projects
          </a>
          <a href="#Contact" className="bg-blue-500 px-8 py-3 rounded">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
