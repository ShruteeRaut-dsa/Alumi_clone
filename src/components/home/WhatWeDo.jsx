const AlumniCityIcon = () => (
  <svg width="90" height="90" viewBox="0 0 100 100" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="35" width="40" height="55" rx="1" />
    <rect x="20" y="42" width="8" height="8" />
    <rect x="33" y="42" width="8" height="8" />
    <rect x="20" y="55" width="8" height="8" />
    <rect x="33" y="55" width="8" height="8" />
    <rect x="24" y="70" width="12" height="20" />
    <rect x="58" y="50" width="25" height="40" rx="1" />
    <rect x="62" y="55" width="6" height="6" />
    <rect x="72" y="55" width="6" height="6" />
    <rect x="62" y="65" width="6" height="6" />
    <rect x="72" y="65" width="6" height="6" />
    <circle cx="10" cy="82" r="7" />
    <line x1="10" y1="89" x2="10" y2="95" />
    <circle cx="88" cy="82" r="5" />
    <line x1="88" y1="87" x2="88" y2="93" />
    <line x1="5" y1="92" x2="95" y2="92" />
  </svg>
);

const BatchmatesIcon = () => (
  <svg width="90" height="90" viewBox="0 0 100 100" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <polygon points="50,18 85,35 50,52 15,35" />
    <line x1="85" y1="35" x2="85" y2="58" />
    <circle cx="85" cy="62" r="4" />
    <circle cx="50" cy="66" r="10" />
    <path d="M28 92 Q50 76 72 92" />
    <line x1="50" y1="18" x2="50" y2="10" />
    <circle cx="50" cy="8" r="3" />
  </svg>
);

const AlumniDirectoryIcon = () => (
  <svg width="90" height="90" viewBox="0 0 100 100" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <rect x="25" y="10" width="50" height="80" rx="4" />
    <line x1="25" y1="25" x2="75" y2="25" />
    <circle cx="50" cy="44" r="10" />
    <path d="M32 72 Q50 58 68 72" />
    <line x1="35" y1="80" x2="65" y2="80" />
  </svg>
);

const AlumniProfileIcon = () => (
  <svg width="90" height="90" viewBox="0 0 100 100" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="20" width="52" height="64" rx="4" />
    <circle cx="34" cy="44" r="11" />
    <path d="M16 76 Q34 62 52 76" />
    <rect x="36" y="12" width="52" height="60" rx="4" fill="white" stroke="#333" />
    <circle cx="62" cy="34" r="10" />
    <path d="M44 64 Q62 50 80 64" />
    <line x1="14" y1="14" x2="14" y2="20" />
    <line x1="11" y1="17" x2="17" y2="17" />
    <line x1="76" y1="74" x2="76" y2="80" />
    <line x1="73" y1="77" x2="79" y2="77" />
  </svg>
);

const cards = [
  {
    icon: <AlumniCityIcon />,
    title: "Alumni in your city",
    description: "Find alumni living in your city & connect with them",
    buttonLabel: "Alumni In My City",
  },
  {
    icon: <BatchmatesIcon />,
    title: "Your Batchmates",
    description: "View our exclusive batchmates directory to know about whereabouts of your batchmates",
    buttonLabel: "My Batchmates",
  },
  {
    icon: <AlumniDirectoryIcon />,
    title: "Alumni Directory",
    description: "Explore complete alumni directory & connect with alumni with your interests & domain.",
    buttonLabel: "View Directory",
  },
  {
    icon: <AlumniProfileIcon />,
    title: "Your Alumni Profile",
    description: "Create & complete your alumni profile and remain connected with all opportunities matching",
    buttonLabel: "My Profile",
  },
];

export default function WhatWeDo() {
  return (
    <section
      style={{
        width: "100%",
        backgroundColor: "#ffffff",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      {/* Heading + Subheading — white bg, with padding */}
      <div style={{ padding: "60px 40px 40px 40px" }}>
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "700",
            color: "#1a1a1a",
            margin: "0 0 18px 0",
          }}
        >
          What we do?
        </h2>
        <p
          style={{
            fontSize: "17px",
            color: "#444444",
            maxWidth: "820px",
            margin: "0 auto",
            lineHeight: "1.8",
          }}
        >
          Deshpande Skilling is attempting to contribute to rural income by skilling graduate rural youth to
          enhance their employability and earn their jobs in the organized sector.
        </p>
      </div>

      {/* Full-width grey section */}
      <div
        style={{
          width: "100%",
          backgroundColor: "#ebebeb",
          padding: "40px 24px 50px 24px",
          boxSizing: "border-box",
        }}
      >
        {/* 4 equal cards in one row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                padding: "50px 30px 44px 30px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
              }}
            >
              {/* Icon */}
              <div style={{ marginBottom: "26px" }}>{card.icon}</div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: "700",
                  color: "#1a1a1a",
                  margin: "0 0 14px 0",
                }}
              >
                {card.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: "14px",
                  color: "#666666",
                  lineHeight: "1.75",
                  margin: "0 0 36px 0",
                  flexGrow: 1,
                }}
              >
                {card.description}
              </p>

              {/* Button */}
              <button
                style={{
                  backgroundColor: "#e8722a",
                  color: "#ffffff",
                  border: "none",
                  padding: "14px 20px",
                  borderRadius: "4px",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: "pointer",
                  fontFamily: "Arial, sans-serif",
                  letterSpacing: "0.3px",
                  width: "100%",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#cf6120")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#e8722a")}
              >
                {card.buttonLabel}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}