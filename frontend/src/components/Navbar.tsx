import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/guesthub_logo.png"; // ✅ your logo file
import { useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== "/") return;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className="sticky top-0 z-50 backdrop-blur border-b border-[#d9c5b2]"
      style={{
        background:
          "linear-gradient(135deg, rgba(230, 196, 137, 0.92), rgba(21, 99, 209, 0.85))",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img
              src={logo}
              alt="GuestHub Logo"
              className="h-10 w-10 rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <span className="text-xl font-bold text-[#4b3f33] group-hover:text-[#2e251d] transition-colors">
              GuestHub
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {["home", "about", "features", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="text-[#4b3f33]/80 hover:text-[#2e251d] font-medium transition-colors"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>

          {/* Get Started Button */}
          <Link to="/login">
            <Button
              className="shadow-sm hover:shadow-md transition-all text-[#fff]"
              style={{
                backgroundColor: isHovered ? "#a68a6b" : "#c1a383",
                borderRadius: "9999px",
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
