import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Model Portfolio", path: "/portfolio" },
  { label: "Miss Supranational", path: "/supranational" },
  { label: "Charity", path: "/trueu-world" },
  { label: "Events", path: "/mb" },
  { label: "Press", path: "/press" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm">
      <nav className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
      <Link
  to="/"
  className="font-display whitespace-nowrap text-sm md:text-base tracking-[0.15em] uppercase mr-10"
>
  REBECCA SHANDLEY
</Link>
        {/* Desktop Nav */}
        
<ul className="hidden lg:flex flex-nowrap items-center gap-8 whitespace-nowrap">
  {navItems.map((item) => (
    <li key={item.path} className="whitespace-nowrap">
      <Link
        to={item.path}
        className={`nav-link whitespace-nowrap ${
          location.pathname === item.path ? "nav-link-active" : ""
        }`}
      >
        {item.label}
      </Link>
    </li>
  ))}
</ul>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-t border-border overflow-hidden"
          >
            <ul className="flex flex-col items-center gap-6 py-8">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`nav-link ${location.pathname === item.path ? "nav-link-active" : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
