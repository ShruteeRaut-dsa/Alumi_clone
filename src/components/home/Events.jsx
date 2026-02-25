import { Calendar, MapPin } from "lucide-react";

import e1 from "../../assets/events/e1.jpg";
import e2 from "../../assets/events/e2.jpg";
import e3 from "../../assets/events/e3.jpg";

export default function Events() {
  const events = [
    {
      img: e1,
      title: "Social Immersion",
      date: "Jul 27, 2024 : 11:00 AM - 04:00 PM",
      location: "Deshpande Skilling , Hubballi",
    },
    {
      img: e2,
      title: "Social Immersion for Deshpande Skilling Alumni",
      date: "Dec 16, 2023",
      location: "Deshpande Skilling , Hubballi",
    },
    {
      img: e3,
      title: "Social Immersion for Deshpande Skilling Alumni",
      date: "Aug 26, 2023",
      location: "Deshpande Skilling , Hubballi",
    },
  ];

  return (
    <section
      style={{
        backgroundColor: "#f7f7f7",
        padding: "80px 0",
        width: "100%",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          maxWidth: "100%",
          margin: "0 auto",
          padding: "0 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "48px",
        }}
      >
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "600",
            color: "#1f2937",
            margin: 0,
          }}
        >
          Events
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
            fontFamily: "Arial, sans-serif",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f3f4f6")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ffffff")}
        >
          VIEW ALL
        </button>
      </div>

      {/* Cards Grid */}
      <div
        style={{
          maxWidth: "100%",
          margin: "0 auto",
          padding: "0 40px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
          boxSizing: "border-box",
        }}
      >
        {events.map((event, i) => (
          <div
            key={i}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "6px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.13)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.08)")
            }
          >
            {/* Image */}
            <img
              src={event.img}
              alt="event"
              style={{
                width: "100%",
                height: "260px",
                objectFit: "cover",
                display: "block",
              }}
            />

            {/* Content */}
            <div
              style={{
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
              }}
            >
              {/* Title */}
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: "600",
                  color: "#1f2937",
                  margin: "0 0 12px 0",
                  lineHeight: "1.5",
                }}
              >
                {event.title}
              </h3>

              {/* Past Event Badge */}
              <span
                style={{
                  display: "inline-block",
                  fontSize: "13px",
                  backgroundColor: "#e5e7eb",
                  color: "#6b7280",
                  padding: "5px 14px",
                  borderRadius: "999px",
                  width: "fit-content",
                  marginBottom: "16px",
                }}
              >
                Past Event
              </span>

              {/* Date */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#6b7280",
                  fontSize: "14px",
                  marginBottom: "8px",
                }}
              >
                <Calendar size={15} />
                {event.date}
              </div>

              {/* Location */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#6b7280",
                  fontSize: "14px",
                }}
              >
                <MapPin size={15} />
                {event.location}
              </div>

              {/* Spacer */}
              <div style={{ flexGrow: 1 }} />

              {/* Read More */}
              <div style={{ marginTop: "24px", textAlign: "right" }}>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "14px",
                    color: "#e8722a",
                    fontWeight: "600",
                    cursor: "pointer",
                    padding: 0,
                    fontFamily: "Arial, sans-serif",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                  onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                >
                  READ MORE →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}