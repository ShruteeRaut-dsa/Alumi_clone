import { Facebook, Twitter, Linkedin, Youtube, Instagram } from "lucide-react";
import logo from "../../assets/Almashines-logo.png";

function Circle({ children }) {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        color: "#1f2937",
        width: "40px",
        height: "40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        border: "1px solid #e5e7eb",
        boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
        cursor: "pointer",
        flexShrink: 0,
        transition: "transform 0.2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </div>
  );
}

function LinkItem({ children }) {
  return (
    <span
      style={{
        cursor: "pointer",
        color: "#ffffff",
        fontSize: "15px",
        fontWeight: "500",
        letterSpacing: "0.3px",
        transition: "color 0.2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#d1d5db")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
    >
      {children}
    </span>
  );
}

function Divider() {
  return (
    <span style={{ color: "#6b7280", fontSize: "15px" }}>|</span>
  );
}

export default function Footer() {
  return (
    <footer style={{ fontFamily: "Arial, sans-serif", marginTop: "96px" }}>

      {/* MAIN DARK SECTION */}
      <div
        style={{
          backgroundColor: "#1f2937",
          color: "#ffffff",
          textAlign: "center",
          padding: "48px 20px",
        }}
      >
        {/* SOCIAL ICONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "32px",
          }}
        >
          <Circle><Facebook size={18} /></Circle>
          <Circle><Twitter size={18} /></Circle>
          <Circle><Linkedin size={18} /></Circle>
          <Circle><Youtube size={18} /></Circle>
          <Circle><Instagram size={18} /></Circle>
        </div>

        {/* NAV LINKS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <LinkItem>HOME</LinkItem>
          <Divider />
          <LinkItem>ABOUT</LinkItem>
          <Divider />
          <LinkItem>CONTACT</LinkItem>
          <Divider />
          <LinkItem>SITEMAP</LinkItem>
          <Divider />
          <LinkItem>TERMS</LinkItem>
          <Divider />
          <LinkItem>PRIVACY</LinkItem>
        </div>
      </div>

      {/* BOTTOM STRIP */}
      <div
        style={{
          backgroundColor: "#f3f4f6",
          padding: "16px 20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
          fontSize: "14px",
          color: "#6b7280",
        }}
      >
        <span>Powered by</span>
        <img
          src={logo}
          alt="AlmaShines logo"
          style={{ height: "20px", objectFit: "contain" }}
        />
      </div>

    </footer>
  );
}