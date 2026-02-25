import React, { useState } from "react";

const styles = {
  page: {
    fontFamily: "'Segoe UI', sans-serif",
    margin: 0,
    padding: 0,
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  },

  // HERO BANNER
  heroBanner: {
    backgroundColor: "#222",
    padding: "48px 40px 80px",
    color: "#fff",
  },
  heroTitle: {
    fontSize: "1.8rem",
    fontWeight: "300",
    margin: 0,
  },

  // MAIN CONTENT
  mainContent: {
    display: "flex",
    justifyContent: "center",
    marginTop: "-44px",
    padding: "0 16px 60px",
  },

  // LOGIN CARD
  loginCard: {
    display: "flex",
    width: "100%",
    maxWidth: "760px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 16px rgba(0,0,0,0.10)",
    borderRadius: "4px",
    overflow: "hidden",
  },

  // LEFT PANEL
  leftPanel: {
    flex: 1,
    padding: "48px 32px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRight: "1px solid #e8e8e8",
    textAlign: "center",
  },
  leftLogoCircle: {
    width: 64,
    height: 64,
    borderRadius: "50%",
    backgroundColor: "#2e7d32",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "700",
    fontSize: "1.3rem",
    marginBottom: "12px",
  },
  leftLogoText: {
    color: "#2e7d32",
    fontWeight: "700",
    fontSize: "1.3rem",
    lineHeight: "1.3",
    marginBottom: "20px",
  },
  leftTagline: {
    fontSize: "1.1rem",
    fontWeight: "400",
    color: "#222",
    marginBottom: "16px",
    lineHeight: "1.4",
  },
  leftDesc: {
    fontSize: "0.88rem",
    color: "#888",
    lineHeight: "1.6",
  },

  // RIGHT PANEL
  rightPanel: {
    flex: 1,
    padding: "40px 36px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "16px",
  },
  rightHeading: {
    fontSize: "1rem",
    fontWeight: "400",
    color: "#333",
    marginBottom: "8px",
    lineHeight: "1.5",
  },
  fbBtn: {
    backgroundColor: "#3b5998",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "14px",
    fontWeight: "700",
    fontSize: "0.82rem",
    letterSpacing: "0.07em",
    cursor: "pointer",
    width: "100%",
  },
  googleBtn: {
    backgroundColor: "#db4437",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "14px",
    fontWeight: "700",
    fontSize: "0.82rem",
    letterSpacing: "0.07em",
    cursor: "pointer",
    width: "100%",
  },
  linkedinBtn: {
    backgroundColor: "#0077b5",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "14px",
    fontWeight: "700",
    fontSize: "0.82rem",
    letterSpacing: "0.07em",
    cursor: "pointer",
    width: "100%",
  },

  // OR divider
  orDivider: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    margin: "4px 0",
  },
  orLine: {
    flex: 1,
    height: "1px",
    backgroundColor: "#ddd",
  },
  orCircle: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    border: "1px solid #ccc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.8rem",
    color: "#888",
    backgroundColor: "#fff",
  },

  // Email input
  emailRow: {
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid #ccc",
    paddingBottom: "8px",
  },
  emailInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "0.95rem",
    color: "#333",
    backgroundColor: "transparent",
    fontFamily: "'Segoe UI', sans-serif",
  },
  emailSubmitBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#e8611a",
    fontSize: "1.2rem",
    padding: "0 4px",
  },

  // Help widget
  helpWidget: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "24px",
    padding: "10px 18px",
    fontSize: "0.85rem",
    color: "#333",
    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
};


export default function Job() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const handleEmailSubmit = () => {
    if (!email.trim()) return;
    setSubmitted({
      action: "Email Login/Signup",
      email: email.trim(),
      timestamp: new Date().toLocaleString(),
    });
  };

  const handleSocialConnect = (platform) => {
    setSubmitted({
      action: `Connect with ${platform}`,
      platform,
      timestamp: new Date().toLocaleString(),
    });
  };

  return (
    <div style={styles.page}>
      {/* HERO BANNER */}
      <div style={styles.heroBanner}>
        <h1 style={styles.heroTitle}>Signup / Login</h1>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.mainContent}>
        <div style={styles.loginCard}>

          {/* LEFT PANEL */}
          <div style={styles.leftPanel}>
            <div style={styles.leftLogoCircle}>DS</div>
            <div style={styles.leftLogoText}>Deshpande<br />Skilling</div>
            <p style={styles.leftTagline}>
              Impact unit of<br />Deshpande Foundation
            </p>
            <p style={styles.leftDesc}>
              Sign up or log in to stay connected with<br />your community
            </p>
          </div>

          {/* RIGHT PANEL */}
          <div style={styles.rightPanel}>
            <p style={styles.rightHeading}>
              Choose any one of the following<br />to Signup/Login
            </p>

            <button style={styles.fbBtn} onClick={() => handleSocialConnect("Facebook")}>
              CONNECT WITH FACEBOOK
            </button>
            <button style={styles.googleBtn} onClick={() => handleSocialConnect("Google")}>
              CONNECT WITH GOOGLE
            </button>
            <button style={styles.linkedinBtn} onClick={() => handleSocialConnect("LinkedIn")}>
              CONNECT WITH LINKEDIN
            </button>

            {/* OR divider */}
            <div style={styles.orDivider}>
              <div style={styles.orLine} />
              <div style={styles.orCircle}>OR</div>
              <div style={styles.orLine} />
            </div>

            {/* Email Input */}
            <div style={styles.emailRow}>
              <input
                style={styles.emailInput}
                type="email"
                placeholder="Enter your Email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleEmailSubmit()}
              />
              <button style={styles.emailSubmitBtn} onClick={handleEmailSubmit}>
                ➤
              </button>
            </div>

            {/* Extracted Output */}
            {submitted && (
              <div style={{
                marginTop: "16px",
                backgroundColor: "#1a2235",
                borderRadius: "4px",
                padding: "16px",
              }}>
                <p style={{ color: "#7ec8e3", fontSize: "0.78rem", marginBottom: "10px", fontWeight: "600", letterSpacing: "0.06em" }}>
                  EXTRACTED OUTPUT
                </p>
                {Object.entries(submitted).map(([key, value]) => (
                  <div key={key} style={{ marginBottom: "8px" }}>
                    <span style={{ color: "#5a7fa0", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{key}: </span>
                    <span style={{ color: "#e8edf5", fontSize: "0.88rem" }}>{value}</span>
                  </div>
                ))}
                <pre style={{
                  backgroundColor: "#111825",
                  borderRadius: "4px",
                  padding: "12px",
                  color: "#a8d8a8",
                  fontSize: "0.75rem",
                  marginTop: "10px",
                  overflowX: "auto",
                  whiteSpace: "pre",
                }}>
                  {JSON.stringify(submitted, null, 2)}
                </pre>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* HELP WIDGET */}
      <div style={styles.helpWidget}>
        💬 Need Help?
      </div>
    </div>
  );
}