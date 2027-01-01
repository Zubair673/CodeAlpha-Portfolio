
import React, { useState, useEffect, useRef } from "react";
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
  const menuRef = useRef(null);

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

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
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

      <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 items-center justify-between px-6 lg:px-10 py-3">

        {/* Logo */}
        <div className="flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-10 w-auto"
          />
        </div>

        {/* Center Navigation */}
        <nav className="absolute left-1/2 -translate-x-1/2 bg-themeCard/95 backdrop-blur-md border border-orange-500/30 rounded-full px-3 py-2 shadow-xl">
          <ul className="flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleClick(item.name)}
                  className={`flex items-center gap-2 px-4 lg:px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition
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

        {/* Right Side Buttons - Outside Navigation Box */}
        <div className="flex items-center gap-3 shrink-0">

          {/* Theme Button */}
          <button
            onClick={toggleTheme}
            className="w-11 h-11 rounded-full bg-themeCard border border-orange-500/30 text-themeText flex items-center justify-center hover:bg-orange-500 hover:text-white transition shadow-lg"
            title={isDark ? "Light Mode" : "Dark Mode"}
          >
            {isDark ? <FaSun /> : <FaMoon />}
          </button>

          {/* Resume Button */}
          <a
            href={resume || undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-full font-semibold flex items-center gap-2 transition shadow-lg whitespace-nowrap"
          >
            <FaFileAlt />
            Resume
          </a>

        </div>
      </header>

      {/* ================= MOBILE ================= */}

      <div
        ref={menuRef}
        className="md:hidden fixed top-0 left-0 right-0 z-50"
      >

        {/* Mobile Top Bar */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 bg-themeCard/95 backdrop-blur-md border-b border-orange-500/30 shadow-lg">

          {/* Logo */}
          <img
            src="/logo.png"
            alt="Logo"
            className="h-8 w-auto shrink-0"
          />

          {/* Right Controls */}
          <div className="flex items-center gap-2">

            {/* Theme */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full border border-orange-500/30 text-themeText flex items-center justify-center hover:bg-orange-500 hover:text-white transition"
              title={isDark ? "Light Mode" : "Dark Mode"}
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>

            {/* Resume */}
            <a
              href={resume || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-full flex items-center gap-2 text-sm font-semibold transition whitespace-nowrap"
            >
              <FaFileAlt />
              Resume
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-9 h-9 flex items-center justify-center text-xl text-themeText"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <>
            <div
              className="fixed inset-0 top-[60px] z-40 bg-black/30"
              onClick={() => setMenuOpen(false)}
            />

            <nav className="absolute top-full left-3 right-3 z-50 mt-2 bg-themeCard border border-orange-500/20 rounded-xl overflow-hidden shadow-xl">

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

            </nav>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
