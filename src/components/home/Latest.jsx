import { Eye } from "lucide-react";

const posts = [
  {
    img: "https://alumni.dfindia.org/api/campusfeed/s3?img=assets/images/campusfeed/2036229_1770619623TvB8yC.jpg&width=450",
    date: "Feb 09, 2026",
    title: "Skill Dialogue 2026 | Deshpande Skilling Campus, Hubballi",
    description: null,
    views: 34,
  },
  {
    img: "https://alumni.dfindia.org/api/campusfeed/s3?img=assets/images/campusfeed/2036229_1767767824LWginB.jpg&width=450",
    date: "Jan 07, 2026",
    title: "Welcome to Development Dialogue 2026 | Deshpande Skilling Campus, Hubballi",
    description: null,
    views: 42,
  },
  {
    img: "https://alumni.dfindia.org/api/campusfeed/s3?img=assets/images/campusfeed/2036229_17595556622C3GdG.jpg&width=450",
    date: "Oct 04, 2025",
    title: "🎉 Nomination open for Alumni Recognition and Rewards Program for Quarter 02! 🏆 last date 10th october 2025",
    description:
      "Recognition will be picked based on individual profession growth and contribution to Skilling and you can nominate yourself or nominate your friend or nominate...",
    views: 163,
  },
];

const CalendarIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#888"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export default function Latest() {
  return (
    <section
      style={{
        width: "100%",
        backgroundColor: "#ffffff",
        fontFamily: "Arial, sans-serif",
        padding: "40px 0",
      }}
    >
      {/* Centered container */}
      <div
        style={{
          maxWidth: "100%",
          margin: "0 auto",
          padding: "0 20px",
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <h2
            style={{
              fontSize: "30px",
              fontWeight: "400",
              color: "#1a1a1a",
              margin: 0,
            }}
          >
            Latest at DF
          </h2>
          <button
            style={{
              border: "1px solid #bbbbbb",
              padding: "7px 18px",
              fontSize: "13px",
              fontWeight: "500",
              backgroundColor: "#ffffff",
              cursor: "pointer",
              color: "#333333",
              letterSpacing: "0.5px",
              fontFamily: "Arial, sans-serif",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5f5")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ffffff")}
          >
            VIEW ALL
          </button>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "0 32px",
          }}
        >
          {posts.map((post, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Image */}
              <img
                src={post.img}
                alt="post"
                style={{
                  width: "100%",
                  height: "320px",
                  objectFit: "cover",
                  display: "block",
                }}
              />

              {/* Content */}
              <div
                style={{
                  padding: "14px 16px 0 0",
                  paddingRight: index < 2 ? "32px" : "0",
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1,
                }}
              >
                {/* Date */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginBottom: "8px",
                  }}
                >
                  <CalendarIcon />
                  <span style={{ fontSize: "13px", color: "#888888" }}>{post.date}</span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: "600",
                    color: "#1a1a1a",
                    margin: "0",
                    lineHeight: "1.55",
                  }}
                >
                  {post.title}
                </h3>

                {/* Description (3rd card only) */}
                {post.description && (
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#999999",
                      marginTop: "10px",
                      lineHeight: "1.65",
                      margin: "10px 0 0 0",
                    }}
                  >
                    {post.description}
                  </p>
                )}

                {/* Push footer to bottom */}
                <div style={{ flexGrow: 1 }} />

                {/* Footer */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "20px",
                    paddingBottom: "20px",
                    borderBottom: "1px solid #e0e0e0",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      fontSize: "13px",
                      color: "#888888",
                    }}
                  >
                    <Eye size={14} strokeWidth={1.8} />
                    {post.views}
                  </span>

                  <button
                    style={{
                      background: "none",
                      border: "none",
                      color: "#e8722a",
                      fontWeight: "600",
                      fontSize: "13px",
                      cursor: "pointer",
                      padding: 0,
                      fontFamily: "Arial, sans-serif",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      letterSpacing: "0.3px",
                    }}
                  >
                    READ MORE →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
