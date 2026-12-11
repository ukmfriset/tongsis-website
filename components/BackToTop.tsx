"use client";

import { FiChevronUp } from "react-icons/fi";


import { useEffect, useState } from "react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Jalankan fungsi pengecekan posisi scroll halaman
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          type="button"
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#3D6045] to-[#0D3039] text-white shadow-lg shadow-[#3D6045]/20 transition-all duration-300 hover:scale-110 hover:shadow-[#3D6045]/40 animate-fade-in"
        >
          {/* Icon Panah Atas SVG Minimalis */}
          <FiChevronUp aria-hidden="true" className="editorial-icon" />
        </button>
      )}
    </>
  );
}