import React, { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes, FaFileAlt, FaSun, FaMoon } from "react-icons/fa";

const Navbar = ({ active, handleNavClick, navItems, isDark, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resume, setResume] = useState("");
  const [headerHeight, setHeaderHeight] = useState(64);
  const menuRef = useRef(null);
  const mobileBarRef = useRef(null);

  const API_URL = "https://codealpha-portfolio-1.onrender.com";

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await fetch(`${API_URL}/api/hero`);
        const data = await res.json();
        if (data?.success && data?.hero?.resume) {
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

  // Lock background page scroll when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [menuOpen]);

  useEffect(() => {
    const updateHeight = () => {
      if (mobileBarRef.current) {
        setHeaderHeight(mobileBarRef.current.offsetHeight);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const handleClick = (name) => {
    handleNavClick(name);
    setMenuOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(name.toLowerCase())?.scrollIntoView({
        behavior: "smooth",
      });
    });
  };

  return (
    <>
      {/* ================= DESKTOP ================= */}
      <header className="hidden md:flex fixed top-0 inset-x-0 z-50 items-center justify-between gap-4 px-6 lg:px-10 py-3 bg-themeCard/80 backdrop-blur-md border-b border-orange-500/20">
        <a href="#home" className="flex items-center shrink-0">
          <img src="/logo.png" alt="Logo" className="h-9 lg:h-10 w-auto" />
        </a>

        <nav className="min-w-0 bg-themeCard/95 border border-orange-500/30 rounded-full px-2 py-1.5 shadow-lg">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleClick(item.name)}
                  type="button"
                  className={`flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-full text-xs lg:text-sm font-medium whitespace-nowrap transition ${
                    active === item.name
                      ? "bg-orange-500 text-white"
                      : "text-themeText hover:bg-orange-500/20"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={toggleTheme}
            type="button"
            className="w-10 h-10 rounded-full bg-themeCard border border-orange-500/30 text-themeText flex items-center justify-center hover:bg-orange-500 hover:text-white transition shadow-md"
            title={isDark ? "Light Mode" : "Dark Mode"}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <FaSun /> : <FaMoon />}
          </button>

          {resume ? (
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 lg:px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition shadow-md whitespace-nowrap"
            >
              <FaFileAlt />
              <span>Resume</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="bg-orange-500/50 text-white/80 px-4 lg:px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-not-allowed"
            >
              <FaFileAlt />
              <span>Resume</span>
            </span>
          )}
        </div>
      </header>

      {/* ================= MOBILE ================= */}
      <div ref={menuRef} className="md:hidden fixed top-0 inset-x-0 z-50">
        <div
          ref={mobileBarRef}
          className="flex items-center justify-between gap-2 px-3 py-2.5 bg-themeCard/95 backdrop-blur-md border-b border-orange-500/30 shadow-lg"
        >
          <a href="#home" className="shrink-0">
            <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
          </a>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={toggleTheme}
              type="button"
              className="w-9 h-9 rounded-full border border-orange-500/30 text-themeText flex items-center justify-center hover:bg-orange-500 hover:text-white transition"
              title={isDark ? "Light Mode" : "Dark Mode"}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>

            <a
              href={resume || undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!resume}
              onClick={(e) => {
                if (!resume) e.preventDefault();
              }}
              className={`px-3 py-2 rounded-full flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold transition whitespace-nowrap ${
                resume
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "bg-orange-500/50 text-white/80 pointer-events-none"
              }`}
            >
              <FaFileAlt />
              <span>Resume</span>
            </a>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              type="button"
              className="w-9 h-9 flex items-center justify-center text-lg text-themeText rounded-lg hover:bg-orange-500/15"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <>
            <div
              style={{ top: `${headerHeight}px` }}
              className="fixed inset-x-0 bottom-0 z-40 bg-black/35 touch-none"
              onClick={() => setMenuOpen(false)}
            />

            <nav
              style={{ maxHeight: `calc(100vh - ${headerHeight + 24}px)` }}
              className="relative z-50 mx-3 mt-2 bg-themeCard border border-orange-500/20 rounded-xl overflow-y-auto overscroll-contain shadow-xl"
            >
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleClick(item.name)}
                  type="button"
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-left transition ${
                    active === item.name
                      ? "bg-orange-500 text-white"
                      : "hover:bg-orange-500/20 text-themeText"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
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
