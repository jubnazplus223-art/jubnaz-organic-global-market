import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 bg-[#0A1931] border-2 border-[#C5A021] text-[#C5A021] hover:bg-[#C5A021] hover:text-[#0A1931] p-3 rounded-2xl shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer"
      title="Scroll to Top"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5 font-bold" />
    </button>
  );
};
