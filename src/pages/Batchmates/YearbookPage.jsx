import { useState } from "react";
import yearbookImage from "../../assets/events/1047_yearbook_cover_image.png";

const photos = [
  yearbookImage
];

const programs = [
  { name: "SkillPlus", members: 5211 },
  { name: "Skillplus -R (DET Hubli)", members: 6186 },
  { name: "SkillPlus-R (DET-Nizamabad)", members: 129 },
  { name: "Unknown", members: 302 },
];

function ShareModal() {
  return (
    <div
      style={{
        position: "absolute",
        top: "40px",
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        padding: "28px 32px 32px 32px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        zIndex: 100,
        width: "340px",
        overflow: "hidden",
      }}
    >
      <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#1a1a1a", margin: "0 0 8px 0" }}>
        Share this Yearbook
      </h3>
      <p style={{ fontSize: "14px", color: "#666", margin: "0 0 24px 0", lineHeight: "1.5" }}>
        Make sure all of your friends are part of Deshpande Skilling yearbook
      </p>

      <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", position: "relative", zIndex: 2 }}>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1px solid #eee", backgroundColor: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: "16px" }}>M</span>
        </div>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: "#25d366", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "white", fontSize: "18px" }}>💬</span>
        </div>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: "#1877f2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "white", fontSize: "16px", fontWeight: "bold" }}>f</span>
        </div>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: "#0a66c2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "white", fontSize: "12px", fontWeight: "bold" }}>in</span>
        </div>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: "#26a5e4", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "white", fontSize: "16px" }}>✈</span>
        </div>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: "#000", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "white", fontSize: "14px", fontWeight: "bold" }}>X</span>
        </div>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1px solid #ddd", backgroundColor: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: "16px" }}>⧉</span>
        </div>
      </div>

      <div style={{
        position: "absolute",
        bottom: "-20px",
        right: "-20px",
        width: "140px",
        height: "100px",
        background: "linear-gradient(135deg, #fda4af 0%, #fb7185 100%)",
        borderRadius: "50% 0 12px 50%",
        opacity: 0.55,
        zIndex: 1,
      }} />
    </div>
  );
}

export default function YearbookPage() {
  const [showShare, setShowShare] = useState(true);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#ffffff", minHeight: "100vh" }}>

      {/* PHOTO GRID BANNER */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(10, 1fr)",
            gridTemplateRows: "repeat(2, 180px)",
            width: "100%",
          }}
        >
          {photos.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`member-${i}`}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ))}
        </div>

        {showShare && (
          <div
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
            onClick={() => setShowShare(false)}
          >
            <div onClick={(e) => e.stopPropagation()}>
              <ShareModal />
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: "48px 60px 60px 60px" }}>
        <h2 style={{ fontSize: "22px", fontWeight: "600", color: "#1a1a1a", margin: "0 0 36px 0" }}>
          Select Program
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "24px",
            marginBottom: "60px",
          }}
        >
          {programs.map((prog, i) => (
            <div
              key={i}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "40px 24px",
                textAlign: "center",
                cursor: "pointer",
                backgroundColor: "#ffffff",
                boxShadow: "none",
                transition: "box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.10)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div style={{ fontSize: "16px", fontWeight: "500", color: "#1a1a1a", marginBottom: "10px" }}>
                {prog.name}
              </div>
              <div style={{ fontSize: "14px", color: "#aaa" }}>
                {prog.members.toLocaleString()} Members
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", fontSize: "14px", color: "#aaa" }}>
          No more results to display
        </div>
      </div>
    </div>
  );
}