import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

const navItems = [
  { label: "NEWS & STORIES", link: "/news", hasDropdown: false, dropdown: [] },
  {
    label: "EVENTS",
    link: "/events",
    hasDropdown: true,
    dropdown: [
      { name: "Events", link: "/events" },
      { name: "Galleries", link: "/galleries" },
    ],
  },
  {
    label: "BATCHMATES",
    link: "/batchmates",
    hasDropdown: true,
    dropdown: [
      { name: "Yearbook", link: "/yearbook" },
      { name: "Invite Batchmates", link: "/invite" },
    ],
  },
  {
    label: "FIND ALUMNI",
    link: "/alumni",
    hasDropdown: true,
    dropdown: [
      { name: "Alumni Directory", link: "/directory" },
      { name: "Alumni Nearby", link: "/nearby" },
    ],
  },
  {
    label: "CAREERS",
    link: "/careers",
    hasDropdown: true,
    dropdown: [
      { name: "Jobs", link: "/jobs" },
      { name: "Internship", link: "/internship" },
    ],
  },
  {
    label: "ABOUT",
    link: "/about",
    hasDropdown: true,
    dropdown: [{ name: "About Us", link: "/about" }],
  },
  { label: "REFER FRIEND", link: "/refer", hasDropdown: false, dropdown: [] },
];

const ChevronDown = ({ open }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{
      marginLeft: "4px",
      verticalAlign: "middle",
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
      transition: "transform 0.2s ease",
    }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export default function Navbar() {
  const [activeItem, setActiveItem] = useState(null);
  const [closeTimer, setCloseTimer] = useState(null); // 👈 Added

  const handleMouseEnter = (index) => {
    if (closeTimer) clearTimeout(closeTimer); // 👈 Prevent instant close
    setActiveItem(index);
  };

  const handleMouseLeave = () => {
    const timer = setTimeout(() => {
      setActiveItem(null);
    }, 250); // 👈 Small delay added (250ms)
    setCloseTimer(timer);
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 40px",
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        fontFamily: "Arial, sans-serif",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img
          src={logo}
          style={{ width: "100px", height: "50px", objectFit: "contain" }}
        />
        <div>
          <div
            style={{
              color: "#2e9e4f",
              fontWeight: "700",
              fontSize: "18px",
              lineHeight: "1.2",
            }}
          >
            Deshpande
          </div>
          <div
            style={{
              color: "#2e9e4f",
              fontWeight: "700",
              fontSize: "18px",
              lineHeight: "1.2",
            }}
          >
            Skilling
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "8px",
        }}
      >
        <Link to="/login">
          <button
            style={{
              backgroundColor: "#e8722a",
              color: "#ffffff",
              border: "none",
              padding: "10px 22px",
              borderRadius: "4px",
              fontSize: "14px",
              fontWeight: "700",
              letterSpacing: "0.5px",
              cursor: "pointer",
              fontFamily: "Arial, sans-serif",
            }}
          >
            JOIN / LOGIN
          </button>
        </Link>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          {navItems.map((item, index) => (
            <div
              key={index}
              style={{ position: "relative" }}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                to={item.link}
                style={{
                  textDecoration: "none",
                  color: activeItem === index ? "#2e9e4f" : "#333333",
                  fontSize: "13px",
                  fontWeight: "600",
                  letterSpacing: "0.3px",
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  transition: "color 0.2s ease",
                  paddingBottom: "6px",
                }}
              >
                {item.label}
                {item.hasDropdown && (
                  <ChevronDown open={activeItem === index} />
                )}
              </Link>

              <div
                style={{
                  position: "absolute",
                  bottom: "0px",
                  left: 0,
                  width: activeItem === index ? "100%" : "0%",
                  height: "2px",
                  backgroundColor: "#2e9e4f",
                  transition: "width 0.2s ease",
                }}
              />

              {item.hasDropdown && activeItem === index && (
                <div
                  onMouseEnter={() => handleMouseEnter(index)}   // 👈 Keeps open
                  onMouseLeave={handleMouseLeave}
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    left: "0",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
                    borderRadius: "4px",
                    minWidth: "200px",
                    zIndex: 999,
                    padding: "8px 0",
                  }}
                >
                  {item.dropdown.map((dropItem, dIndex) => (
                    <Link
                      key={dIndex}
                      to={dropItem.link}
                      style={{
                        display: "block",
                        padding: "12px 24px",
                        textDecoration: "none",
                        color: "#555555",
                        fontSize: "14px",
                        fontFamily: "Arial, sans-serif",
                        fontWeight: "400",
                        transition: "color 0.2s ease, background 0.2s ease",
                      }}
                    >
                      {dropItem.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}