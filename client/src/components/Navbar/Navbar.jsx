
import React, { useState, useEffect } from "react";
import {
  FaBars,
  FaTimes,
  FaFileAlt,
  FaSun,
  FaMoon,
} from "react-icons/fa";

const Navbar = ({
  active,
  handleNavClick,
  navItems,
  isDark,
  toggleTheme,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resume, setResume] = useState("");

  const API_URL = "https://codealpha-portfolio-1.onrender.com";

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await fetch(`${API_URL}/api/hero`);
        const data = await res.json();

        if (data.success) {
          setResume(data.hero.resume);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchHero();
  }, []);

  const handleClick = (name) => {
    handleNavClick(name);
    setMenuOpen(false);

    document.getElementById(name.toLowerCase())?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ================= DESKTOP ================= */}

      <div className="hidden md:flex fixed top-0 left-0 right-0 z-50 items-center justify-between px-8 py-3 bg-themeCard/95 backdrop-blur-md border-b border-orange-500/30 shadow-xl">

        {/* Logo */}
        <div className="px-5 py-2">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-9 w-auto"
          />
        </div>

        {/* Navigation */}
        <nav className="px-4 py-2">
          <ul className="flex items-center gap-3">
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleClick(item.name)}
                  className={`flex items-center gap-2 px-5 py-2 transition
                  ${
                    active === item.name
                      ? "bg-orange-500 text-white"
                      : "text-themeText hover:bg-orange-500/20"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Buttons */}
        <div className="flex items-center gap-3">

          {/* Theme Button */}
          <button
            onClick={toggleTheme}
            className="bg-themeBg border border-orange-500/30 text-themeText w-12 h-12 flex items-center justify-center hover:bg-orange-500 hover:text-white transition"
            title={isDark ? "Light Mode" : "Dark Mode"}
          >
            {isDark ? <FaSun /> : <FaMoon />}
          </button>

          {/* Resume */}
          <a
            href={resume}
            target="_blank"
            rel="noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 font-semibold flex items-center gap-2 transition"
          >
            <FaFileAlt />
            Resume
          </a>

        </div>
      </div>

      {/* ================= MOBILE ================= */}

      <div className="md:hidden fixed top-0 left-0 right-0 z-50">

        {/* Outside Click Overlay */}
        {menuOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/30"
            onClick={() => setMenuOpen(false)}
          />
        )}

        <div className="relative z-50 flex items-center gap-3 px-3 py-3 bg-themeCard/95 backdrop-blur-md border-b border-orange-500/30 shadow-xl">

          {/* Logo + Menu */}
          <div className="flex-1 px-4 py-2 flex justify-between items-center">

            <img
              src="/logo.png"
              alt="Logo"
              className="h-8"
            />

            <div className="flex items-center gap-4">

              {/* Theme Button */}
              <button
                onClick={toggleTheme}
                className="text-xl text-themeText hover:text-orange-500 transition"
                title={isDark ? "Light Mode" : "Dark Mode"}
              >
                {isDark ? <FaSun /> : <FaMoon />}
              </button>

              {/* Menu Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-2xl text-themeText"
              >
                {menuOpen ? <FaTimes /> : <FaBars />}
              </button>

            </div>
          </div>

          {/* Resume */}
          <a
            href={resume}
            target="_blank"
            rel="noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 flex items-center gap-2 font-semibold transition whitespace-nowrap"
          >
            <FaFileAlt />
            <span className="text-sm">Resume</span>
          </a>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-full left-3 right-3 z-50 mt-2 bg-themeCard border border-orange-500/20 overflow-hidden shadow-xl">

            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleClick(item.name)}
                className={`w-full flex items-center gap-3 px-6 py-4 text-left transition
                ${
                  active === item.name
                    ? "bg-orange-500 text-white"
                    : "hover:bg-orange-500/20 text-themeText"
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}

          </div>
        )}

      </div>
    </>
  );
};

export default Navbar;
