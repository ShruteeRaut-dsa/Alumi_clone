import { useState } from "react";

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ShareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const posts = [
  {
    id: 1,
    date: "Feb 09, 2026",
    title: "Skill Dialogue 2026 | Deshpande Skilling Campus, Hubballi",
    description: null,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1739089800_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&q=80",
  },
  {
    id: 2,
    date: "Jan 07, 2026",
    title: "Welcome to Development Dialogue 2026 | Deshpande Skilling Campus, Hubballi",
    description: null,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1736237400_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80",
  },
  {
    id: 3,
    date: "Oct 04, 2025",
    title: "🎉 Nomination open for Alumni Recognition and Rewards Program for Quarter 02! 🏆 last date 10th october 2025",
    description: "Recognition will be picked based on individual profession growth and contribution to Skilling and you can nominate yourself or nominate your friend or nominate...",
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1728030600_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&q=80",
  },
  {
    id: 4,
    date: "Sep 08, 2025",
    title: "Koushalya Kalarava - August 2025",
    description: null,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1725791400_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80",
  },
  {
    id: 5,
    date: "Aug 18, 2025",
    title: "Deshpande Skilling - Women's Session: Empowered Journey – Women at Work and Beyond",
    description: "Dear All, Women's Session: Empowered Journey – Women at Work and Beyond We are delighted to share that we successfully conducted the women's session...",
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1724000000_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
  },
  {
    id: 6,
    date: "Aug 07, 2025",
    title: 'Virtual Women Alumni Meet— "Empowered Journeys: Women at Work & Beyond"',
    description: 'Dear Alumni, We\'re excited to invite you to a special virtual session exclusively for Women Alumni — "Empowered Journeys: Women at Work &...',
    image: null,
    fallback: null,
  },
  {
    id: 7,
    date: "Aug 05, 2025",
    title: "Koushalya Kalarava - July 2025",
    description: null,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1722857400_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80",
  },
  {
    id: 8,
    date: "Jul 07, 2025",
    title: "Koushalya Kalarava - June 2025",
    description: null,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1720357800_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80",
  },
  {
    id: 9,
    date: "May 05, 2025",
    title: "Koushalya Kalarava - April 2025",
    description: null,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1715000000_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80",
  },
  {
    id: 10,
    date: "Feb 10, 2025",
    title: '"Alumni Meet: Founder\'s Vision- 2024-25"',
    description: null,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1707578400_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
  },
  {
    id: 11,
    date: "Jan 17, 2025",
    title: "Alumni Meet - Founder's Vision",
    description: "Dear Alumni, Greetings from the Skilling Alumni Cell! We hope you're doing well. We are happy to invite you to the Alumni Meet on Monday, 3rd February 2025,...",
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1705500000_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400&q=80",
  },
  {
    id: 12,
    date: "Jan 09, 2025",
    title: "🎉 Nomination open for Alumni Recognition and Rewards Program for Quarter 03! 🏆 last date 15th January 2025",
    description: "Recognition will be picked based on individual profession growth and contribution to Skilling and you can nominate yourself or nominate your friend or nominate...",
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1704800000_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&q=80",
  },
  {
    id: 13,
    date: "Jan 07, 2025",
    title: "Alumni Meet at Bengaluru -2024",
    description: null,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1704700000_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80",
  },
  {
    id: 14,
    date: "Dec 14, 2024",
    title: "Deshpande Skilling - Alumni Meet at Bangalore Registration Form - 21st December 2024",
    description: "Dear All, I hope this mail finds you well! We are thrilled to announce that we are conducting an Alumni Meet in Bangalore this 21st December! These Alumni meet...",
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1702600000_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&q=80",
  },
  {
    id: 15,
    date: "Sep 29, 2022",
    title: "Discovering untapped Potential!Opportunity to Grow & Learn",
    description: "Ershad comes from a family of four. His father is a farmer, and mother, a homemaker. Being the youngest in the family, he is close to everyone, especially his...",
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1664400000_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400&q=80",
  },
  {
    id: 16,
    date: "Sep 26, 2022",
    title: "Breaking Barriers ! Read the story of who found it as ideal",
    description: "Hailing from a family of four—parents, a younger brother and herself, Shilpa comes from very modest roots. Her father is a farmer, and mother a housewife....",
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/newsphotos/t1664100000_thumbnail.jpg",
    fallback: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80",
  },
];

function PostCard({ post }) {
  const [imgSrc, setImgSrc] = useState(post.image);

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#ffffff",
        borderRadius: "6px",
        overflow: "hidden",
        marginBottom: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      {/* Image — only if exists */}
      {post.image && (
        <div style={{ width: "300px", flexShrink: 0 }}>
          <img
            src={imgSrc}
            alt={post.title}
            onError={() => setImgSrc(post.fallback)}
            style={{
              width: "100%",
              height: "100%",
              minHeight: "160px",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>
      )}

      {/* Content */}
      <div
        style={{
          flex: 1,
          padding: "20px 24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          position: "relative",
        }}
      >
        {/* Date + Share row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "#888",
              fontSize: "13px",
            }}
          >
            <CalendarIcon />
            {post.date}
          </div>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#aaa",
              padding: 0,
            }}
          >
            <ShareIcon />
          </button>
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "15px",
            fontWeight: "500",
            color: "#2c4a7c",
            margin: "0 0 10px 0",
            lineHeight: "1.5",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
        >
          {post.title}
        </h3>

        {/* Description */}
        {post.description && (
          <p
            style={{
              fontSize: "13px",
              color: "#888",
              margin: 0,
              lineHeight: "1.6",
            }}
          >
            {post.description}
          </p>
        )}
      </div>
    </div>
  );
}

export default function NewsStoriesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Posts");
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#f0f0f0",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* ── SIDEBAR ── */}
      <div
        style={{
          width: "460px",
          flexShrink: 0,
          padding: "24px 0 40px 0",
        }}
      >
        {/* Search bar */}
        <div
          style={{
            display: "flex",
            margin: "0 0 28px 60px",
            marginRight: "24px",
          }}
        >
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: "10px 14px",
              border: "1px solid #ddd",
              borderRight: "none",
              borderRadius: "4px 0 0 4px",
              fontSize: "14px",
              outline: "none",
              backgroundColor: "#fff",
              color: "#aaa",
              fontFamily: "Arial, sans-serif",
            }}
          />
          <button
            style={{
              padding: "10px 14px",
              backgroundColor: "#e8722a",
              border: "none",
              borderRadius: "0 4px 4px 0",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SearchIcon />
          </button>
        </div>

        {/* CATEGORIES label */}
        <h3
          style={{
            fontSize: "12px",
            fontWeight: "700",
            letterSpacing: "1.8px",
            color: "#555",
            textTransform: "uppercase",
            margin: "0 0 12px 60px",
          }}
        >
          CATEGORIES
        </h3>

        {/* All Posts row */}
        <div
          onClick={() => setActiveCategory("All Posts")}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "12px 20px",
            marginLeft: "60px",
            marginBottom: "4px",
            cursor: "pointer",
            backgroundColor: activeCategory === "All Posts" ? "#e2e2e2" : "#e8e8e8",
            borderLeft: activeCategory === "All Posts"
              ? "4px solid #e8722a"
              : "4px solid transparent",
            fontSize: "15px",
            fontWeight: activeCategory === "All Posts" ? "600" : "400",
            color: "#333",
          }}
        >
          All Posts
        </div>

        {/* Categories row — toggle sub-items */}
        <div
          onClick={() => setCategoriesOpen(!categoriesOpen)}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "12px 20px",
            marginLeft: "60px",
            marginBottom: "0",
            cursor: "pointer",
            backgroundColor: "#e8e8e8",
            borderLeft: "4px solid transparent",
            fontSize: "15px",
            fontWeight: "400",
            color: "#333",
          }}
        >
          Categories
        </div>

        {/* Sub-categories — only show when categoriesOpen */}
        {categoriesOpen && (
          <div style={{ marginTop: "4px" }}>
            {["Alumni Stories", "Institute Updates"].map((sub) => (
              <div
                key={sub}
                onClick={() => setActiveCategory(sub)}
                style={{
                  padding: "10px 20px 10px 76px",
                  fontSize: "14px",
                  color: activeCategory === sub ? "#e8722a" : "#444",
                  cursor: "pointer",
                  fontWeight: activeCategory === sub ? "600" : "400",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#e8722a")}
                onMouseLeave={(e) => (e.currentTarget.style.color = activeCategory === sub ? "#e8722a" : "#444")}
              >
                {sub}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div
        style={{
          flex: 1,
          padding: "24px 32px 60px 0",
        }}
      >
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}

        {/* End footer */}
        <div
          style={{
            marginTop: "24px",
            backgroundColor: "#e0e0e0",
            padding: "18px",
            textAlign: "center",
            fontSize: "14px",
            color: "#666",
            borderRadius: "4px",
          }}
        >
          You have reached the end!
        </div>
      </div>
    </div>
  );
}