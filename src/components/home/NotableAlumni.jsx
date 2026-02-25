export default function NotableAlumni() {
  const alumni = [
    {
      img: "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1660110107_WS2ogaBE51.jpg?w=400&format=webp",
      name: "Saloni Ashok Patil",
      role: "Programmer Trainee - Cognizant",
      city: "Bangalore",
    },
    {
      img: "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1660110052_Ha0ed6ZnH7.jpg?w=400&format=webp",
      name: "Anjali, Dharwad",
      role: "AXIS BANK, Bangalore - Assistant Manager",
      city: "",
    },
    {
      img: "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1660109985_5ZTrSPLKYh.jpg?w=400&format=webp",
      name: "Sameer Kundaragi",
      role: "IT Recruiter - Census Technologies",
      city: "Banglore",
    },
    {
      img: "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1660109904_gS4dyhhNjh.jpg?w=400&format=webp",
      name: "Shakheer Mulla",
      role: "Programmer Trainee - Cognizant",
      city: "Bangalore",
    },
  ];

  return (
    <section
      style={{
        padding: "60px 0",
        backgroundColor: "#f5f5f5",
        fontFamily: "Arial, sans-serif",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Container */}
      <div
        style={{
          maxWidth: "100%",
          padding: "0 20px",
          boxSizing: "border-box",
        }}
      >
        {/* Title */}
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "600",
            color: "#1f2937",
            margin: "0 0 48px 0",
          }}
        >
          Notable Alumni
        </h2>

        {/* Grid — 4 columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "32px",
          }}
        >
          {alumni.map((item, index) => (
            <div key={index}>
              {/* Image */}
              <img
                src={item.img}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "240px",
                  objectFit: "cover",
                  borderRadius: "6px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  display: "block",
                }}
              />

              {/* Text */}
              <div style={{ marginTop: "20px" }}>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "#1f2937",
                    margin: "0 0 8px 0",
                  }}
                >
                  {item.name}
                </h3>

                <p
                  style={{
                    fontSize: "15px",
                    color: "#4b5563",
                    margin: "0 0 4px 0",
                    lineHeight: "1.6",
                  }}
                >
                  {item.role}
                </p>

                {item.city && (
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#4b5563",
                      margin: 0,
                      lineHeight: "1.6",
                    }}
                  >
                    {item.city}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}