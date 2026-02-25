import { useState } from "react";

const galleries = [
  {
    id: 1,
    title: "Diwali Celebrations | Deshpande Skilling",
    items: 19,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1699682141_C9d9idr0n5_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=600&q=80",
  },
  {
    id: 2,
    title: '"Alumni Canvas: Founders Brushstroke "',
    items: 34,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1697614723_Yiy2bi1gcn_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  },
  {
    id: 3,
    title: "World Environment day -2023-24",
    items: 21,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1686035967_pWoYtj9NXT_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80",
  },
  {
    id: 4,
    title: "Alumni Meet - 2023",
    items: 81,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1679980618_T05biNzXHf_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
  },
  {
    id: 5,
    title: "Skill Dialogue 2023",
    items: 45,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1679980618_T05biNzXHf_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80",
  },
  {
    id: 6,
    title: "Deshpande Foundation Presents",
    items: 28,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1676021786_ZlqYzLY8kU_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80",
  },
  {
    id: 7,
    title: "Yoga Day_21-6-2022",
    items: 21,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/sizea/2036229_yoga.jpg",
    fallback: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=80",
  },
  {
    id: 8,
    title: "Independence Day Celebration Skilling 2022-23",
    items: 36,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/sizea/2036229_independence.jpg",
    fallback: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=600&q=80",
  },
  {
    id: 9,
    title: "Deshpande SkillPlus Conclave-2022_Skilling",
    items: 40,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/sizea/2036229_skillplus.jpg",
    fallback: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&q=80",
  },
  {
    id: 10,
    title: "Social Immersion 2023",
    items: 17,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/sizea/2036229_social.jpg",
    fallback: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
  },
  {
    id: 11,
    title: "Campus Life 2022",
    items: 30,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1661850240_oimoruxLj9_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&q=80",
  },
  {
    id: 12,
    title: "Graduation Ceremony 2022",
    items: 52,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1661849589_uPeVALgurH_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
  },
  {
    id: 13,
    title: "Annual Sports Day 2022",
    items: 24,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1661845250_IJSFbbwjjj_thumb.jpg",
    fallback: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80",
  },
];

const ShareIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

function GalleryCard({ gallery }) {
  const [hovered, setHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(gallery.image);

  return (
    <div style={{ cursor: "pointer" }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: "8px",
          backgroundColor: "#e0e0e0",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={imgSrc}
          alt={gallery.title}
          onError={() => setImgSrc(gallery.fallback)}
          style={{
            width: "100%",
            height: "360px",
            objectFit: "cover",
            display: "block",
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.3s ease",
          }}
        />
        {hovered && (
          <button
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              backgroundColor: "#ffffff",
              border: "none",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              color: "#555",
            }}
          >
            <ShareIcon />
          </button>
        )}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginTop: "10px",
          gap: "12px",
        }}
      >
        <p style={{ fontSize: "14px", color: "#1a1a1a", margin: 0, lineHeight: "1.5" }}>
          {gallery.title}
        </p>
        <span style={{ fontSize: "13px", color: "#777777", whiteSpace: "nowrap", flexShrink: 0 }}>
          {gallery.items} Items
        </span>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const categories = [{ label: "All", count: 13 }];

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
          paddingTop: "36px",
        }}
      >
        {/* "GALLERY CATEGORIES" heading — 60px from left edge */}
        <h3
          style={{
            fontSize: "12px",
            fontWeight: "700",
            letterSpacing: "1.8px",
            color: "#555",
            textTransform: "uppercase",
            margin: "0 0 16px 60px",
          }}
        >
          GALLERY CATEGORIES
        </h3>

        {/* "All (13)" row — starts at same 60px indent, stretches to sidebar's right */}
        {categories.map((cat, index) => (
          <div
            key={index}
            onClick={() => setActiveCategory(index)}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginLeft: "60px",
              padding: "13px 20px",
              cursor: "pointer",
              backgroundColor: "#e2e2e2",
              borderLeft: activeCategory === index
                ? "4px solid #e8722a"
                : "4px solid transparent",
              fontSize: "15px",
              fontWeight: activeCategory === index ? "600" : "400",
              color: "#333",
            }}
          >
            <span>{cat.label}</span>
            <span style={{ color: "#888", fontSize: "14px" }}>({cat.count})</span>
          </div>
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div
        style={{
          flex: 1,
          padding: "36px 40px 60px 20px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "28px",
          }}
        >
          {galleries.map((gallery) => (
            <GalleryCard key={gallery.id} gallery={gallery} />
          ))}
        </div>

        <div
          style={{
            marginTop: "48px",
            backgroundColor: "#e0e0e0",
            padding: "20px",
            textAlign: "center",
            fontSize: "14px",
            color: "#666666",
            borderRadius: "4px",
          }}
        >
          No more galleries to display!
        </div>
      </div>
    </div>
  );
}