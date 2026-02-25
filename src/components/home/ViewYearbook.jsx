export default function ViewYearbook() {
  const images = [
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/women/65.jpg",
    "https://randomuser.me/api/portraits/women/12.jpg",
    "https://randomuser.me/api/portraits/men/32.jpg",
    "https://randomuser.me/api/portraits/men/75.jpg",
    "https://randomuser.me/api/portraits/men/15.jpg",
  ];

  return (
    <section
      style={{
        width: "100vw",
        margin: "0",
        padding: "0",
        boxSizing: "border-box",
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: "40% 60%",
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
      }}
    >
      {/* LEFT — Orange panel */}
      <div
        style={{
          backgroundColor: "#f5a623",
          padding: "80px 100px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Heading */}
        <h1
          style={{
            fontSize: "52px",
            fontWeight: "600",
            color: "#ffffff",
            margin: "0 0 20px 0",
            lineHeight: "1.35",
            maxWidth: "560px",
          }}
        >
          Connect with your old friends on Yearbook
        </h1>

        {/* Divider */}
        <div
          style={{
            width: "260px",
            height: "1.5px",
            backgroundColor: "rgba(255,255,255,0.6)",
            marginBottom: "24px",
          }}
        />

        {/* Subtitle */}
        <p
          style={{
            fontSize: "20px",
            color: "#ffffff",
            margin: "0 0 32px 0",
            fontWeight: "400",
          }}
        >
          Search alumni from all year
        </p>

        {/* Button */}
        <button
          style={{
            backgroundColor: "#ffffff",
            color: "#333333",
            border: "none",
            padding: "14px 36px",
            fontSize: "17px",
            fontWeight: "500",
            cursor: "pointer",
            borderRadius: "4px",
            fontFamily: "Arial, sans-serif",
            width: "fit-content",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f3f4f6")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ffffff")}
        >
          View Yearbook
        </button>
      </div>

      {/* RIGHT — 3x2 image grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: "0",
          overflow: "hidden",
        }}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`alumni-${i}`}
            style={{
              width: "100vw",
        margin: "0",
        padding: "0",
        boxSizing: "border-box",
        overflow: "hidden",
              height: "100%",
              objectFit: "cover",
              display: "block",
              minHeight: "50vh",
            }}
          />
        ))}
      </div>
    </section>
  );
}