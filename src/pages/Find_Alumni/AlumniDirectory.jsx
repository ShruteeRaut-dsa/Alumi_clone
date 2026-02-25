import { useState } from "react";

const filters = [
  "Search by Role",
  "Program",
  "Year of Joining",
  "Year of Graduation",
  "Cohort",
  "Course",
  "Current City",
  "Chapters",
  "Company",
  "Designation",
  "Work Industry",
  "Other Institute",
  "Other Degree",
  "Other Department",
];

const members = [
  {
    id: 1,
    name: "_Bharat Kadam",
    classOf: "Class of 2023",
    program: "Deshpande Full Stack Developer Program (DFSDP)",
    batch: "Skillplus -R (DET Hubli)",
    location: "Hubballi, Karnataka",
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/profiles/480x480/3337919.jpg?v=1691254839",
  },
  {
    id: 2,
    name: "-LAXMAN MEKALE",
    classOf: "Student, Class of 2024",
    program: "Deshpande Koutilya Fellowship (DKF)",
    batch: "Skillplus -R (DET Hubli)",
    location: "Basavakalyana taluku, Karnataka",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    id: 3,
    name: "01fm20mba012",
    classOf: "Class of 2019",
    program: "Kousalya Fellowship Program (KFP)",
    batch: "Skillplus -R (DET Hubli)",
    location: "",
    image: null,
    placeholder: "#9333ea",
  },
  {
    id: 4,
    name: "132_bhavya_bhajantri",
    classOf: "Class of 2023",
    program: "Deshpande Information Technology Fellowship Program (DIT)",
    batch: "Skillplus -R (DET Hubli)",
    location: "Bangalore, Karnataka",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
  },
  {
    id: 5,
    name: "143Nagaraj Kammar",
    classOf: "Class of 2022",
    program: "Deshpande Susandhi Fellowship (DSF)",
    batch: "Skillplus -R (DET Hubli)",
    location: "Punjab, Punjab",
    image: "https://randomuser.me/api/portraits/men/44.jpg",
  },
  {
    id: 6,
    name: "99 Nagaraja S",
    classOf: "Class of 2017",
    program: "Deshpande Chaitanya Fellowship Program (DCF)",
    batch: "Skillplus -R (DET Hubli)",
    location: "Hubli",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
  },
  {
    id: 7,
    name: "A M Pruthvi",
    classOf: "Class of 2023",
    program: "Deshpande Koutilya Fellowship (DKF)",
    batch: "Skillplus -R (DET Hubli)",
    location: "Harihara taluku, Karnataka",
    image: "https://randomuser.me/api/portraits/women/66.jpg",
  },
  {
    id: 8,
    name: "A Rekha",
    classOf: "Class of 2024",
    program: "Deshpande Koutilya Fellowship (DKF)",
    batch: "Skillplus -R (DET Hubli)",
    location: "Kampli, Karnataka",
    image: null,
    placeholder: "#7c3aed",
    placeholderText: "A",
  },
  {
    id: 9,
    name: "A N Rashmi",
    classOf: "Class of 2022",
    program: "DWD-DHARWAD-CSI-01, C.S.I College Of Commerce, Dharwad",
    batch: "SkillPlus",
    location: "Dharwad, Karnataka",
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&q=80",
  },
  {
    id: 10,
    name: "A S Vani",
    classOf: "Class of 2023",
    program: "BALLARI - SMT. ALLUM SUMANGALAMMA MEMORIAL COLLEGE FOR WOMEN",
    batch: "SkillPlus",
    location: "Bengaluru, Karnataka",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: 11,
    name: "Aamir Shaikh",
    classOf: "Class of 2015",
    program: "Deshpande Susandhi Electrician Program (DSEP)",
    batch: "Skillplus -R (DET Hubli)",
    location: "Dubai, Dubai",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
  },
  {
    id: 12,
    name: "Aankita Poojari",
    classOf: "Class of 2024",
    program: "SIRSI - GOVT. FIRST GRADE COLLEGE",
    batch: "SkillPlus",
    location: "Unchalli banvasi road sirsi",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
  },
];

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

function MemberCard({ member }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "6px",
        overflow: "hidden",
        backgroundColor: "#ffffff",
        cursor: "pointer",
        transition: "box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.10)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      {/* Photo */}
      {member.image && !imgError ? (
        <img
          src={member.image}
          alt={member.name}
          onError={() => setImgError(true)}
          style={{ width: "100%", height: "230px", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "230px",
            backgroundColor: member.placeholder || "#9333ea",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {member.placeholderText ? (
            <span style={{ fontSize: "80px", fontWeight: "700", color: "rgba(255,255,255,0.7)" }}>
              {member.placeholderText}
            </span>
          ) : (
            <svg width="80" height="80" viewBox="0 0 24 24" fill="rgba(255,255,255,0.5)">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
            </svg>
          )}
        </div>
      )}

      {/* Info */}
      <div style={{ padding: "16px" }}>
        <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#1a1a1a", margin: "0 0 4px 0" }}>
          {member.name}
        </h3>
        <p style={{ fontSize: "12px", color: "#888", margin: "0 0 2px 0" }}>{member.classOf}</p>
        <p style={{ fontSize: "12px", color: "#888", margin: "0 0 2px 0", lineHeight: "1.4" }}>
          , {member.program}
        </p>
        <p style={{ fontSize: "12px", color: "#888", margin: "0 0 2px 0" }}>{member.batch}</p>
        {member.location && (
          <p style={{ fontSize: "12px", color: "#888", margin: "0" }}>{member.location}</p>
        )}
      </div>
    </div>
  );
}

export default function AlumniDirectory() {
  const [keyword, setKeyword] = useState("");
  const [openFilter, setOpenFilter] = useState(null);

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#f3f4f6",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* ── SIDEBAR FILTERS ── */}
      <div
        style={{
          width: "340px",
          flexShrink: 0,
          padding: "24px 20px",
          backgroundColor: "#f3f4f6",
        }}
      >
        <h2 style={{ fontSize: "18px", fontWeight: "600", color: "#1a1a1a", margin: "0 0 16px 0" }}>
          Filters
        </h2>

        {/* Keyword search */}
        <div style={{ display: "flex", marginBottom: "16px" }}>
          <input
            type="text"
            placeholder="Enter Keyword.."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{
              flex: 1,
              padding: "10px 14px",
              border: "1px solid #ddd",
              borderRight: "none",
              borderRadius: "4px 0 0 4px",
              fontSize: "14px",
              outline: "none",
              backgroundColor: "#fff",
              color: "#999",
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

        {/* Filter buttons */}
        {filters.map((filter, i) => (
          <div
            key={i}
            onClick={() => setOpenFilter(openFilter === i ? null : i)}
            style={{
              padding: "14px 16px",
              backgroundColor: "#e5e5e5",
              marginBottom: "6px",
              borderRadius: "2px",
              cursor: "pointer",
              fontSize: "15px",
              color: "#333",
              fontWeight: "400",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{filter}</span>
            <span style={{ fontSize: "12px", color: "#777" }}>{openFilter === i ? "▲" : "▼"}</span>
          </div>
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ flex: 1, padding: "24px 32px 60px 24px" }}>

        {/* Members count banner */}
        <div
          style={{
            backgroundColor: "#1e3a5f",
            color: "#ffffff",
            padding: "18px 24px",
            borderRadius: "4px",
            fontSize: "16px",
            fontWeight: "500",
            marginBottom: "24px",
          }}
        >
          11836 Members in community
        </div>

        {/* All Profiles heading */}
        <h3 style={{ fontSize: "16px", fontWeight: "400", color: "#888", margin: "0 0 20px 0" }}>
          All Profiles
        </h3>

        {/* 4-column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          style={{
            backgroundColor: "rgba(30,58,95,0.08)",
            padding: "40px 32px",
            borderRadius: "4px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "600",
              color: "rgba(30,58,95,0.4)",
              margin: "0 0 8px 0",
            }}
          >
            11824 More are Active on Deshpande Skilling Community
          </h3>
          <p style={{ fontSize: "14px", color: "rgba(30,58,95,0.4)", margin: "0 0 24px 0" }}>
            Complete Directory of the Deshpande Skilling Community is restricted for active members.
          </p>
          <button
            style={{
              backgroundColor: "#e8722a",
              color: "#ffffff",
              border: "none",
              padding: "12px 32px",
              fontSize: "14px",
              fontWeight: "700",
              borderRadius: "4px",
              cursor: "pointer",
              letterSpacing: "0.5px",
              fontFamily: "Arial, sans-serif",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#cf6120")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#e8722a")}
          >
            VIEW ALL
          </button>
        </div>
      </div>
    </div>
  );
}