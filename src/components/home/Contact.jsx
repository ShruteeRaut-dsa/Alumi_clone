import { useState } from "react";

export default function ContactAndSignup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Form submitted:", form);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#ffffff",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* ── CONTACT SECTION ── */}
      <div
        style={{
          maxWidth: "100%",
          margin: "0 auto",
          padding: "40px 60px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            border: "1px solid #e0e0e0",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          {/* LEFT — Reach Out Form */}
          <div
            style={{
              padding: "32px 36px",
              borderRight: "1px solid #e0e0e0",
            }}
          >
            <h2
              style={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#1a1a1a",
                margin: "0 0 24px 0",
                paddingBottom: "16px",
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              Reach Out
            </h2>

            {/* Name */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "13px", color: "#2563eb", display: "block", marginBottom: "6px" }}>
                Your Name <span style={{ color: "red" }}>*</span>
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #cccccc",
                  outline: "none",
                  fontSize: "14px",
                  padding: "6px 0",
                  color: "#333",
                  backgroundColor: "transparent",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "13px", color: "#2563eb", display: "block", marginBottom: "6px" }}>
                Your Email <span style={{ color: "red" }}>*</span>
              </label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #cccccc",
                  outline: "none",
                  fontSize: "14px",
                  padding: "6px 0",
                  color: "#333",
                  backgroundColor: "transparent",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Phone */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "13px", color: "#1a1a1a", display: "block", marginBottom: "4px" }}>
                Phone No.
              </label>
              <span style={{ fontSize: "11px", color: "#2563eb", display: "block", marginBottom: "6px" }}>
                Country Code
              </span>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <select
                  style={{
                    border: "none",
                    borderBottom: "1px solid #cccccc",
                    outline: "none",
                    fontSize: "13px",
                    padding: "6px 4px",
                    backgroundColor: "transparent",
                    color: "#333",
                    cursor: "pointer",
                  }}
                >
                  <option>+91 India</option>
                  <option>+1 USA</option>
                  <option>+44 UK</option>
                </select>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone No."
                  style={{
                    flex: 1,
                    border: "none",
                    borderBottom: "1px solid #cccccc",
                    outline: "none",
                    fontSize: "14px",
                    padding: "6px 0",
                    color: "#333",
                    backgroundColor: "transparent",
                  }}
                />
              </div>
            </div>

            {/* Message */}
            <div style={{ marginBottom: "28px" }}>
              <label style={{ fontSize: "13px", color: "#2563eb", display: "block", marginBottom: "6px" }}>
                Your Message <span style={{ color: "red" }}>*</span>
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={3}
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #cccccc",
                  outline: "none",
                  fontSize: "14px",
                  padding: "6px 0",
                  color: "#333",
                  backgroundColor: "transparent",
                  resize: "none",
                  boxSizing: "border-box",
                  fontFamily: "Arial, sans-serif",
                }}
              />
            </div>

            {/* Submit */}
            <div style={{ textAlign: "right" }}>
              <button
                onClick={handleSubmit}
                style={{
                  backgroundColor: "#1e3a5f",
                  color: "#ffffff",
                  border: "none",
                  padding: "10px 28px",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                  letterSpacing: "0.5px",
                  fontFamily: "Arial, sans-serif",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#16304f")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1e3a5f")}
              >
                SUBMIT
              </button>
            </div>
          </div>

          {/* RIGHT — Contact Info */}
          <div
            style={{
              padding: "32px 36px",
              backgroundColor: "#fafafa",
            }}
          >
            <h2
              style={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#1a1a1a",
                margin: "0 0 20px 0",
              }}
            >
              Contact Info
            </h2>

            {/* Address */}
            <p
              style={{
                fontSize: "14px",
                color: "#444",
                lineHeight: "1.8",
                margin: "0 0 24px 0",
              }}
            >
              Deshpande Skilling<br />
              Next to Infosys, New Airport Road,<br />
              Gokul Road ,<br />
              Hubli- 580030.
            </p>

            {/* Phone */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <span style={{ fontSize: "16px" }}>📞</span>
              <span style={{ fontSize: "14px", color: "#444" }}>Adarsh Hasvi : 9513965088</span>
            </div>

            {/* Website */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <span style={{ fontSize: "16px" }}>🔗</span>
              <a
                href="https://www.deshpandefoundation.org"
                style={{ fontSize: "14px", color: "#444", textDecoration: "none" }}
              >
                https://www.deshpandefoundation.org
              </a>
            </div>

            {/* Email */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
              <span style={{ fontSize: "16px" }}>✉️</span>
              <span style={{ fontSize: "14px", color: "#444" }}>detalumni@dfmail.org</span>
            </div>

            {/* Social Icons */}
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              {/* Facebook */}
              <a href="#" style={{ width: "34px", height: "34px", borderRadius: "50%", backgroundColor: "#1877f2", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                <span style={{ color: "white", fontSize: "15px", fontWeight: "bold" }}>f</span>
              </a>
              {/* LinkedIn */}
              <a href="#" style={{ width: "34px", height: "34px", borderRadius: "50%", backgroundColor: "#0a66c2", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                <span style={{ color: "white", fontSize: "13px", fontWeight: "bold" }}>in</span>
              </a>
              {/* X / Twitter */}
              <a href="#" style={{ width: "34px", height: "34px", borderRadius: "50%", backgroundColor: "#000000", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                <span style={{ color: "white", fontSize: "14px", fontWeight: "bold" }}>𝕏</span>
              </a>
              {/* YouTube */}
              <a href="#" style={{ width: "34px", height: "34px", borderRadius: "50%", backgroundColor: "#ff0000", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                <span style={{ color: "white", fontSize: "12px" }}>▶</span>
              </a>
              {/* Instagram */}
              <a href="#" style={{ width: "34px", height: "34px", borderRadius: "50%", background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                <span style={{ color: "white", fontSize: "16px" }}>📷</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── CREATE ACCOUNT SECTION ── */}
      <div
        style={{
          textAlign: "center",
          padding: "48px 60px 60px 60px",
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            fontWeight: "600",
            color: "#1a1a1a",
            margin: "0 0 28px 0",
          }}
        >
          Create your account and become one of us
        </h2>

        {/* Image Group */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "28px",
          }}
        >
          <img
            src="https://d1h684srpghjti.cloudfront.net/assets/staticpagesdata/5/JZy7baSKGm1605616210.png?w=1920&format=webp"
            alt="members"
            style={{
              height: "160px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Login/Signup Button */}
        <button
          style={{
            backgroundColor: "#1e3a5f",
            color: "#ffffff",
            border: "none",
            padding: "12px 40px",
            fontSize: "15px",
            fontWeight: "500",
            cursor: "pointer",
            borderRadius: "4px",
            fontFamily: "Arial, sans-serif",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#16304f")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1e3a5f")}
        >
          Login/Signup
        </button>
      </div>
    </div>
  );
}