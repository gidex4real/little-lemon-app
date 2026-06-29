import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Nav.css";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/reservations", label: "Reservations" },
  { to: "/order", label: "Order online" },
  { to: "/login", label: "Login" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close on Escape
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__brand" onClick={closeMenu}>
          <span className="nav__lemon" aria-hidden="true">🍋</span>
          <span className="nav__name">Little Lemon</span>
        </Link>

        {/* Desktop links */}
        <nav className="nav__links" aria-label="Main navigation">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                "nav__link" + (isActive ? " nav__link--active" : "")
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Hamburger */}
        <button
          ref={btnRef}
          className={"nav__hamburger" + (open ? " nav__hamburger--open" : "")}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <nav
        id="mobile-menu"
        ref={menuRef}
        className={"nav__mobile" + (open ? " nav__mobile--open" : "")}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              "nav__mobile-link" + (isActive ? " nav__mobile-link--active" : "")
            }
            onClick={closeMenu}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
