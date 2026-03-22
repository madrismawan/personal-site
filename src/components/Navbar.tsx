import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDarkMode } from "../hooks/useDarkMode";

export default function Navbar() {
  const { isDark, toggle } = useDarkMode();
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
    { to: "/blog", label: "Blog" },
  ];

  return (
    <nav className="w-full py-6">
      <div className="relative flex items-center justify-between">
      <Link to="/" className="flex items-center gap-4">
        <img
          draggable={false}
          src="images/circle.png"
          alt="Avatar"
          className="w-10 h-10 rounded-full border border-(--border)"
        />
      </Link>

      <div className="hidden md:flex items-center gap-1">
        {navLinks.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            onClick={() => setIsMenuOpen(false)}
            className={`px-4 py-1.5 rounded-full text-[14px] font-normal transition-colors ${
              pathname === to
                ? "text-(--text) opacity-90 bg-(--secondary-bg) border border-(--border)"
                : "text-(--text) opacity-60 hover:opacity-90"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggle}
          aria-label="Toggle dark mode"
          className="ml-2 p-2 rounded-full text-(--text) opacity-70 hover:opacity-90 bg-transparent border border-(--border) hover:border-(--border-hover) cursor-pointer"
        >
          {isDark ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
        </button>

        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="md:hidden p-2 rounded-full text-(--text) opacity-80 hover:opacity-100 border border-(--border) hover:border-(--border-hover)"
        >
          {isMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden absolute right-0 top-full mt-3 w-52 rounded-2xl border border-(--border) bg-(--secondary-bg) p-3 shadow-sm z-20">
          <div className="flex flex-col gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setIsMenuOpen(false)}
                className={`px-3 py-2 rounded-xl text-[14px] font-normal transition-colors ${
                  pathname === to
                    ? "text-(--text) opacity-90 bg-(--primary-bg) border border-(--border)"
                    : "text-(--text) opacity-70 hover:opacity-95 hover:bg-(--primary-bg)"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
      </div>
    </nav>
  );
}
