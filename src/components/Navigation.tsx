import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeButton from "@/components/ui/themeButton";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card backdrop-blur-xl px-4">
      <div className="container mx-auto flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold gradient-text">
          Portfolio
        </Link>

        {/* Centered Theme Button */}
        <div className="flex-1 flex justify-center">
          <ThemeButton />
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`relative transition-colors duration-300 ${
                isActive(item.path)
                  ? "text-accent font-semibold"
                  : "text-foreground hover:text-accent"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded bg-white/10 hover:bg-white/20"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden py-4 border-t border-white/10 flex flex-col space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`block py-2 transition-colors duration-300 ${
                isActive(item.path)
                  ? "text-accent font-semibold"
                  : "text-foreground hover:text-accent"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
