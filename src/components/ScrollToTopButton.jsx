import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    // 1. बटन की विजिबिलिटी (400px के बाद)
    const scrolled = window.scrollY;
    setIsVisible(scrolled > 400);

    // 2. स्क्रॉल प्रोग्रेस कैलकुलेशन (%)
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrolled / scrollHeight) * 100;
    setScrollProgress(progress);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // SVG Circle Logic: 100% प्रोग्रेस = 113 circumference
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <button
        type="button"
        onClick={scrollToTop}
        className={`
          relative flex items-center justify-center w-14 h-14 rounded-full shadow-2xl
          bg-white transition-all duration-700 ease-in-out transform
          ${isVisible ? "translate-y-0 opacity-100 scale-100 rotate-0" : "translate-y-24 opacity-0 scale-0 rotate-180"}
          hover:scale-110 active:scale-90 group
        `}
      >
        {/* Progress Circle (SVG) */}
        <svg className="absolute w-full h-full -rotate-90 transform">
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke="currentColor"
            strokeWidth="3"
            fill="transparent"
            className="text-gray-100"
          />
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke="currentColor"
            strokeWidth="3"
            fill="transparent"
            strokeDasharray={circumference}
            style={{ strokeDashoffset: offset, transition: "stroke-dashoffset 0.1s" }}
            className="text-primary"
          />
        </svg>

        {/* Icon with Bounce Animation */}
        <ArrowUp 
          size={22} 
          className="text-dark group-hover:text-primary transition-colors z-10 animate-bounce-slow" 
        />

        {/* Outer Pulsing Glow */}
        {isVisible && (
          <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></span>
        )}
      </button>

      {/* Tailwind Custom Class for slow bounce */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default ScrollToTopButton;