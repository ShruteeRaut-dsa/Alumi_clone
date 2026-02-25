import { useState } from "react";

export default function AboutPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91 India",
    message: "",
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = (e) => {
    setShowScrollTop(e.target.scrollTop > 300);
  };

  return (
    <div
      onScroll={handleScroll}
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        overflowY: "auto",
        position: "relative",
      }}
    >
      {/* ── SECTION 1: About Text ── */}
      <div
        style={{
          padding: "160px 64px 80px 64px",
          maxWidth: "100%",
          backgroundColor: "#ffffff",
        }}
      >
        <p
          style={{
            fontSize: "16px",
            lineHeight: "2",
            color: "#222",
            textAlign: "justify",
            margin: "0 0 28px 0",
          }}
        >
          Deshpande Skilling is a pioneering residential skill development organization that was
          started by the Deshpande Foundation in 2010. It was born out of the pressing need for
          skilled human resources to power the growth of the 100+ social impact organizations the
          Foundation was working with. Rural youth, with education ranging from primary school to
          graduates, were equipped with essential hands-on skill sets currently in demand in the
          local economy. They also cultivated exemplary personality traits like discipline,
          hard-work, sincerity, resourcefulness and most importantly, a problem-solving mindset,
          which enabled them to secure gainful employment in local enterprises with significantly
          higher salaries compared to their peers.
        </p>
        <p
          style={{
            fontSize: "16px",
            lineHeight: "2",
            color: "#222",
            textAlign: "justify",
            margin: 0,
          }}
        >
          Today, DS has grown to become recognized as India's leading skill development
          organization, which not only teaches youth necessary skills for employment but makes
          them learners for life. Our alumni have soared to great heights as entrepreneurs and
          intrapreneurs, bringing glory to their employers and more importantly, to their families
          and communities who had given up hope. DSians are the torchbearers of a new India - they
          shatter glass ceilings, break barriers of class, caste and region and look at every
          problem as an opportunity for personal and professional growth.
        </p>
      </div>

      {/* ── SECTION 2: Contact Info + Map + Form ── */}
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          backgroundColor: "#ffffff",
        }}
      >
        {/* LEFT: Contact Info + Reach Out Form */}
        <div
          style={{
            width: "380px",
            flexShrink: 0,
            padding: "0 0 60px 0",
          }}
        >
          {/* Contact Info Card */}
          <div
            style={{
              margin: "0 0 0 60px",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "32px 32px 36px 32px",
              backgroundColor: "#ffffff",
            }}
          >
            <h2 style={{ fontSize: "22px", fontWeight: "400", color: "#1a1a1a", margin: "0 0 24px 0" }}>
              Contact Info
            </h2>

            <div style={{ fontSize: "14px", color: "#777", lineHeight: "1.8", marginBottom: "24px" }}>
              <div>Deshpande Skilling</div>
              <div>Next to Infosys, New Airport Road,</div>
              <div>Gokul Road ,</div>
              <div>Hubli- 580030.</div>
            </div>

            <div style={{ fontSize: "14px", color: "#777", lineHeight: "2", marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>📞</span>
                <span>Adarsh Hasvi : 9513965088</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>✉</span>
                <span>detalumni@dfmail.org</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>🔗</span>
                <span style={{ color: "#3b82f6" }}>https://www.deshpandefoundation.org</span>
              </div>
            </div>

            {/* Social icons */}
            <div style={{ display: "flex", gap: "10px" }}>
              {/* Facebook */}
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "#1877f2", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </div>
              {/* LinkedIn */}
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "#0a66c2", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2" fill="white"/></svg>
              </div>
              {/* X */}
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "#000", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.262 5.634zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </div>
              {/* YouTube */}
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "#ff0000", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#ff0000"/></svg>
              </div>
              {/* Instagram */}
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </div>
            </div>
          </div>

          {/* Reach Out Form Card */}
          <div
            style={{
              margin: "24px 0 0 60px",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "32px 32px 36px 32px",
              backgroundColor: "#ffffff",
            }}
          >
            <h2 style={{ fontSize: "22px", fontWeight: "400", color: "#1a1a1a", margin: "0 0 20px 0" }}>
              Reach Out
            </h2>
            <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "0 0 28px 0" }} />

            {/* Your Name */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ fontSize: "13px", color: "#3b5998", fontWeight: "500", display: "block", marginBottom: "8px" }}>
                Your Name <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #e5e7eb",
                  padding: "8px 0",
                  fontSize: "14px",
                  color: "#aaa",
                  outline: "none",
                  fontFamily: "Arial, sans-serif",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Your Email */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ fontSize: "13px", color: "#3b5998", fontWeight: "500", display: "block", marginBottom: "8px" }}>
                Your Email <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #e5e7eb",
                  padding: "8px 0",
                  fontSize: "14px",
                  color: "#aaa",
                  outline: "none",
                  fontFamily: "Arial, sans-serif",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Phone */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ fontSize: "13px", color: "#3b5998", fontWeight: "500", display: "block", marginBottom: "8px" }}>
                Phone No.
              </label>
              <div style={{ fontSize: "11px", color: "#777", marginBottom: "6px" }}>Country Code</div>
              <div style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}>
                <select
                  value={form.countryCode}
                  onChange={(e) => setForm({ ...form, countryCode: e.target.value })}
                  style={{
                    border: "none",
                    borderBottom: "1px solid #e5e7eb",
                    padding: "8px 0",
                    fontSize: "13px",
                    color: "#555",
                    outline: "none",
                    backgroundColor: "transparent",
                    fontFamily: "Arial, sans-serif",
                    width: "120px",
                    cursor: "pointer",
                  }}
                >
                  <option>+91 India</option>
                  <option>+1 USA</option>
                  <option>+44 UK</option>
                  <option>+971 UAE</option>
                  <option>+61 Australia</option>
                </select>
                <input
                  type="tel"
                  placeholder="Phone No."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  style={{
                    flex: 1,
                    border: "none",
                    borderBottom: "1px solid #e5e7eb",
                    padding: "8px 0",
                    fontSize: "14px",
                    color: "#aaa",
                    outline: "none",
                    fontFamily: "Arial, sans-serif",
                  }}
                />
              </div>
            </div>

            {/* Your Message */}
            <div style={{ marginBottom: "32px" }}>
              <label style={{ fontSize: "13px", color: "#3b5998", fontWeight: "500", display: "block", marginBottom: "8px" }}>
                Your Message <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <textarea
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #e5e7eb",
                  padding: "8px 0",
                  fontSize: "14px",
                  color: "#aaa",
                  outline: "none",
                  fontFamily: "Arial, sans-serif",
                  resize: "none",
                  boxSizing: "border-box",
                  backgroundColor: "transparent",
                }}
              />
            </div>

            {/* Submit */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                style={{
                  backgroundColor: "#1e3a5f",
                  color: "#ffffff",
                  border: "none",
                  padding: "12px 36px",
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "1px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontFamily: "Arial, sans-serif",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#162d4a")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1e3a5f")}
              >
                SUBMIT
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Google Map iframe */}
        <div style={{ flex: 1, position: "sticky", top: 0, height: "100vh" }}>
          <iframe
            title="Deshpande Skilling Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.4!2d75.0937!3d15.3647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d4b1c7e8b1c7%3A0x1234567890abcdef!2sDeshpande%20Startups%2C%20Hubballi!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Scroll to top / bottom button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          backgroundColor: "#e8722a",
          color: "white",
          border: "none",
          fontSize: "20px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          zIndex: 999,
        }}
      >
        ▲
      </button>
    </div>
  );
}