import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";
import { MdSchool } from "react-icons/md";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = -80;
      const position =
        element.getBoundingClientRect().top + window.pageYOffset + offset;

      window.scrollTo({
        top: position,
        behavior: "smooth",
      });
    }
  };

  const handleSmoothScroll = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        scrollToSection(id);
      }, 400);
    } else {
      scrollToSection(id);
    }

    setTimeout(() => setIsMenuOpen(false), 300);
  };

  const navLinks = [
    { path: "/", label: "Home", isRoute: true },
    { path: "/about", label: "About", isRoute: true },
    { path: "/programs", label: "Programs", isRoute: true },
    { path: "/scholarships", label: "Scholarships", isRoute: true },
    { path: "contact", label: "Contact", isRoute: false },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white ${
        isScrolled
          ? "shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
          : "shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2"
            >
              <div className="p-2 bg-linear-to-br from-blue-600 to-blue-700 rounded-lg">
                <MdSchool className="text-xl lg:text-2xl text-white" />
              </div>
              <span className="text-xl lg:text-2xl font-bold bg-linear-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                SOCMACS
              </span>
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => {
              const isActive = location.pathname === link.path;
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {link.isRoute ? (
                    <Link
                      to={link.path}
                      className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium text-sm lg:text-base relative group ${
                        isActive
                          ? "text-blue-700 bg-blue-50"
                          : "text-gray-700 hover:text-blue-600"
                      }`}
                    >
                      {link.label}
                      <span className={`absolute bottom-1 left-4 right-4 h-0.5 bg-blue-600 transition-all duration-300 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleSmoothScroll(link.path)}
                      className="px-4 py-2 rounded-lg transition-all duration-300 font-medium text-sm lg:text-base text-gray-700 hover:text-blue-600 relative group"
                    >
                      {link.label}
                      <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-blue-600 transition-all duration-300 scale-x-0 group-hover:scale-x-100" />
                    </button>
                  )}
                </motion.div>
              );
            })}
          </nav>

          {/* CTA & Mobile Menu */}
          <div className="flex items-center gap-3 lg:gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/apply")}
              className="hidden sm:flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-2.5 bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 text-sm lg:text-base"
            >
              Apply Now
              <FiArrowUpRight size={16} />
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Overlay */}
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-64 bg-white shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="flex justify-between items-center p-4 border-b border-gray-100">
                <span className="font-bold text-lg text-gray-900">Menu</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={22} className="text-gray-600" />
                </motion.button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 flex flex-col p-4 space-y-1">
                {navLinks.map((link, index) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {link.isRoute ? (
                        <Link
                          to={link.path}
                          onClick={() => setIsMenuOpen(false)}
                          className={`block px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                            isActive
                              ? "bg-blue-50 text-blue-700"
                              : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <button
                          onClick={() => handleSmoothScroll(link.path)}
                          className="w-full text-left px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300"
                        >
                          {link.label}
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              {/* CTA Button */}
              <div className="p-4 border-t border-gray-100">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    navigate("/apply");
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Apply Now
                  <FiArrowUpRight size={16} />
                </motion.button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}