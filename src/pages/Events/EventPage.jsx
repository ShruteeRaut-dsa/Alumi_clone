import { useState } from "react";

const eventsData = [
  {
    id: 1,
    title: "Social Immersion",
    startDate: "Jul 27, 2024",
    startTime: "11:00 AM",
    endDate: "Jul 27, 2024",
    endTime: "4:00 PM",
    location: "Deshpande Skilling, Hubballi",
    isPast: true,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/eventlogos/sizea/20362291721712942.jpg",
  },
  {
    id: 2,
    title: "Social Immersion for Deshpande Skilling Alumni",
    startDate: "Dec 16, 2023",
    startTime: null,
    endDate: "Dec 16, 2023",
    endTime: null,
    location: "Deshpande Skilling, Hubballi",
    isPast: true,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/eventlogos/sizea/20362291702105620.jpg",
  },
  {
    id: 3,
    title: "Social Immersion",
    startDate: "Jul 27, 2024",
    startTime: "11:00 AM",
    endDate: "Jul 27, 2024",
    endTime: "4:00 PM",
    location: "Deshpande Skilling, Hubballi",
    isPast: true,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/eventlogos/sizea/20362291692177973.jpg",
  },

  {
    id: 4,
    title: "Alumni Meet 2023 - Networking for the Future",
    startDate: "Mar 26, 2023",
    startTime: "10:00 AM",
    endDate: "Mar 26, 2023",
    endTime: null,
    location: "Deshpande Skilling, Hubballi",
    isPast: true,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/eventlogos/sizea/20115511679243947.jpg",
  },
  {
    id: 5,
    title: "Azadi ka Amrut Mahotsava",
    startDate: "Aug 17, 2022",
    startTime: "10:30 AM",
    endDate: "Aug 17, 2022",
    endTime: null,
    location: "Deshpande Skilling, Hubballi",
    isPast: true,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/eventlogos/sizea/19848601660643906.jpg",
  },
  {
    id: 6,
    title: "Social Immersion for Deshpande Skilling Alumni",
    startDate: "May 07, 2022",
    startTime: null,
    endDate: "May 07, 2022",
    endTime: null,
    location: "Deshpande Skilling Campus, Hubballi",
    isPast: true,
    image: "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/eventlogos/sizea/19848261660115157.jpg",
  },
];

const categories = [
  { label: "All Events", count: 6 },
  { label: "Past Events", count: 6 },
  { label: "Upcoming Events", count: 0 },
];

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ShareIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

export default function EventPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = eventsData.filter((event) =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ display: "flex", gap: "24px", padding: "24px", fontFamily: "Georgia, serif", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "280px", flexShrink: 0 }}>
        {/* Search */}
        <div style={{ display: "flex", marginBottom: "28px" }}>
          <input
            type="text"
            placeholder="Search by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              flex: 1,
              padding: "10px 14px",
              border: "1px solid #ddd",
              borderRight: "none",
              borderRadius: "4px 0 0 4px",
              fontSize: "14px",
              outline: "none",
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

        {/* Categories */}
        <div>
          <h3 style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", color: "#333", marginBottom: "12px", fontFamily: "Arial, sans-serif", textTransform: "uppercase" }}>
            EVENT CATEGORIES
          </h3>
          {categories.map((cat, index) => (
            <div
              key={index}
              onClick={() => setActiveCategory(index)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 16px",
                marginBottom: "4px",
                cursor: "pointer",
                backgroundColor: activeCategory === index ? "#fff" : "#f0f0f0",
                borderLeft: activeCategory === index ? "4px solid #e8722a" : "4px solid transparent",
                fontFamily: "Arial, sans-serif",
                fontSize: "15px",
                fontWeight: activeCategory === index ? "600" : "400",
                color: "#333",
                transition: "all 0.2s ease",
              }}
            >
              <span>{cat.label}</span>
              <span style={{ color: "#777", fontSize: "14px" }}>({cat.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            style={{
              display: "flex",
              backgroundColor: "#fff",
              borderRadius: "4px",
              overflow: "hidden",
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            }}
          >
            {/* Image */}
            <div style={{ width: "320px", flexShrink: 0 }}>
              <img
                src={event.image}
                alt={event.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>

            {/* Content */}
            <div style={{ flex: 1, padding: "24px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                {/* Title Row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                  <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "600", color: "#1a1a1a", fontFamily: "Arial, sans-serif" }}>
                    {event.title}
                  </h2>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", padding: "0 0 0 16px" }}>
                    <ShareIcon />
                  </button>
                </div>

                {/* Date/Time */}
                <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "8px", color: "#555", fontSize: "14px", fontFamily: "Arial, sans-serif" }}>
                  <ClockIcon />
                  <div>
                    <div>
                      Starts: {event.startDate}
                      {event.startTime ? ` - ${event.startTime}` : ""}
                    </div>
                    <div>
                      Ends: {event.endDate}
                      {event.endTime ? ` - ${event.endTime}` : ""}
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#555", fontSize: "14px", fontFamily: "Arial, sans-serif" }}>
                  <PinIcon />
                  <span>{event.location}</span>
                </div>
              </div>

              {/* Bottom Row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
                {event.isPast && (
                  <span style={{
                    backgroundColor: "#ccc",
                    color: "#555",
                    padding: "6px 18px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontFamily: "Arial, sans-serif",
                  }}>
                    Past Event
                  </span>
                )}
                <button
                  style={{
                    marginLeft: "auto",
                    backgroundColor: "#1a2e4a",
                    color: "#fff",
                    border: "none",
                    padding: "10px 28px",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "600",
                    letterSpacing: "1px",
                    cursor: "pointer",
                    fontFamily: "Arial, sans-serif",
                  }}
                >
                  VIEW
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}