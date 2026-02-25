import { useState } from "react";

export default function Knowledgebase() {
  const [activeVideo, setActiveVideo] = useState(null);

  const knowledgeVideos = [
    { title: "Deshpande Skilling", videoId: "YZFiNy1529Y" },
    { title: "Success stories of Skill+ and Skill+ R program", videoId: "hVF3TcXc_p4" },
    { title: "Deshpande Foundation Skilling", videoId: "A13Bwox9XCM" },
    { title: "LTI Farm Pond Film Full Version", videoId: "Bu4AwbGz2LI" },
  ];

  const alumniVideos = [
    { title: "Shrishti I Skilling Success Story", videoId: "3hmo9m_geH8" },
    { title: "Satish I Skilling Success Story", videoId: "LyWIzIK4NaQ" },
    { title: "Roopa I Skilling Success Story", videoId: "1EksMG1XA0I" },
  ];

  const Card = ({ title, videoId }) => {
    const [hovered, setHovered] = useState(false);

    return (
      <div
        onClick={() => setActiveVideo(videoId)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ cursor: "pointer" }}
      >
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            height: "220px",
            borderRadius: "10px",
          }}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            onError={(e) => {
              e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
            }}
            alt={title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transform: hovered ? "scale(1.05)" : "scale(1)",
              transition: "transform 0.3s ease",
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "#dc2626",
                borderRadius: "50%",
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
              }}
            >
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: "18px solid white",
                  borderTop: "12px solid transparent",
                  borderBottom: "12px solid transparent",
                  marginLeft: "5px",
                }}
              />
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 0,
              width: "100%",
              backgroundColor: "rgba(0,0,0,0.78)",
              color: "#ffffff",
              fontSize: "14px",
              padding: "8px 14px",
              boxSizing: "border-box",
              lineHeight: "1.4",
            }}
          >
            {title}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      style={{
        backgroundColor: "#f5f5f5",
        padding: "80px 0",
        width: "100%",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "100%",
          padding: "0 60px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "36px",
          }}
        >
          <h2
            style={{
              fontSize: "34px",
              fontWeight: "600",
              color: "#1f2937",
              margin: 0,
            }}
          >
            Knowledgebase
          </h2>

          <button
            style={{
              border: "1px solid #d1d5db",
              padding: "9px 22px",
              fontSize: "14px",
              borderRadius: "4px",
              backgroundColor: "#ffffff",
              cursor: "pointer",
              color: "#374151",
            }}
          >
            View All
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "28px",
            marginBottom: "60px",
          }}
        >
          {knowledgeVideos.map((item, i) => (
            <Card key={i} {...item} />
          ))}
        </div>

        <h2
          style={{
            fontSize: "34px",
            fontWeight: "600",
            color: "#1f2937",
            margin: "0 0 36px 0",
          }}
        >
          AlumniSpeaks
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "28px",
          }}
        >
          {alumniVideos.map((item, i) => (
            <Card key={i} {...item} />
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.82)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "90%",
              maxWidth: "860px",
              aspectRatio: "16/9",
            }}
          >
            <iframe
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "10px",
                border: "none",
              }}
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="YouTube video player"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}