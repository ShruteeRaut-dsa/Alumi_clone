import React, { useState } from "react";

const styles = {
  body: {
    fontFamily: "'Segoe UI', sans-serif",
    backgroundColor: "#f0f2f5",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 16px",
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    maxWidth: "860px",
    borderRadius: "4px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  cardHeader: {
    padding: "24px 40px",
    borderBottom: "1px solid #e8edf5",
  },
  cardTitle: {
    fontSize: "1.4rem",
    fontWeight: "400",
    color: "#2d3748",
    margin: 0,
  },
  cardBody: {
    padding: "32px 40px",
    display: "flex",
    flexDirection: "column",
    gap: "28px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "0.9rem",
    fontWeight: "500",
    color: "#2c3e6b",
  },
  req: {
    color: "#c0392b",
    marginLeft: "3px",
  },
  input: {
    fontFamily: "'Segoe UI', sans-serif",
    fontSize: "0.95rem",
    color: "#2d3748",
    border: "none",
    borderBottom: "1.5px solid #d0d7e3",
    padding: "8px 0",
    outline: "none",
    backgroundColor: "transparent",
    width: "100%",
    transition: "border-color 0.2s",
  },
  phoneRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: "16px",
  },
  countryCodeWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  countryLabel: {
    fontSize: "0.75rem",
    color: "#8a93a8",
  },
  select: {
    fontFamily: "'Segoe UI', sans-serif",
    fontSize: "0.9rem",
    color: "#2d3748",
    border: "1px solid #d0d7e3",
    borderRadius: "4px",
    padding: "6px 28px 6px 8px",
    outline: "none",
    backgroundColor: "#fff",
    cursor: "pointer",
  },
  error: {
    fontSize: "0.78rem",
    color: "#c0392b",
    marginTop: "2px",
  },
  cardFooter: {
    padding: "16px 40px 32px",
    display: "flex",
    justifyContent: "flex-end",
  },
  submitBtn: {
    fontFamily: "'Segoe UI', sans-serif",
    fontSize: "0.85rem",
    fontWeight: "600",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#fff",
    backgroundColor: "#1e2d4d",
    border: "none",
    borderRadius: "4px",
    padding: "12px 32px",
    cursor: "pointer",
  },
  // Output panel
  outputPanel: {
    width: "100%",
    maxWidth: "860px",
    marginTop: "24px",
    backgroundColor: "#1a2235",
    borderRadius: "4px",
    padding: "28px 32px",
  },
  outputTitle: {
    fontFamily: "Georgia, serif",
    fontSize: "1.1rem",
    color: "#7ec8e3",
    fontWeight: "400",
    marginBottom: "20px",
    paddingBottom: "12px",
    borderBottom: "1px solid #2c3e5a",
  },
  outputGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px 32px",
    marginBottom: "20px",
  },
  outputItem: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  outputKey: {
    fontSize: "0.72rem",
    color: "#5a7fa0",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
  },
  outputValue: {
    fontSize: "0.95rem",
    color: "#e8edf5",
    wordBreak: "break-word",
  },
  jsonBlock: {
    backgroundColor: "#111825",
    borderRadius: "4px",
    padding: "16px",
    fontFamily: "'Courier New', monospace",
    fontSize: "0.82rem",
    color: "#a8d8a8",
    whiteSpace: "pre",
    overflowX: "auto",
  },
};

const COUNTRY_CODES = [
  { code: "+91", label: "+91 India" },
  { code: "+1",  label: "+1 USA" },
  { code: "+44", label: "+44 UK" },
  { code: "+61", label: "+61 AU" },
  { code: "+81", label: "+81 JP" },
  { code: "+49", label: "+49 DE" },
];

const initialForm = {
  candidateName: "",
  countryCode: "+91",
  phoneNumber: "",
  collegeName: "",
  graduationYear: "",
  relationship: "",
};

export default function ReferFriend() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.candidateName.trim())
      newErrors.candidateName = "Please enter the candidate's name.";
    if (!form.phoneNumber.trim() || !/^\d{6,15}$/.test(form.phoneNumber.trim()))
      newErrors.phoneNumber = "Please enter a valid phone number (digits only).";
    if (!form.collegeName.trim())
      newErrors.collegeName = "Please enter the college name.";
    if (!form.graduationYear.trim() || !/^\d{4}$/.test(form.graduationYear.trim()))
      newErrors.graduationYear = "Please enter a valid 4-digit graduation year.";
    if (!form.relationship.trim())
      newErrors.relationship = "Please describe your relationship with the candidate.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted({
      "Candidate Name":      form.candidateName.trim(),
      "Phone Number":        `${form.countryCode} ${form.phoneNumber.trim()}`,
      "College Name":        form.collegeName.trim(),
      "Year of Graduation":  form.graduationYear.trim(),
      "Alumni Relationship": form.relationship.trim(),
    });
  };

  const inputFocusStyle = (name) => ({
    ...styles.input,
    borderBottomColor: errors[name] ? "#c0392b" : "#d0d7e3",
  });

  return (
    <div style={styles.body}>
      {/* Form Card */}
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <h1 style={styles.cardTitle}>Refer Friend</h1>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={styles.cardBody}>

            {/* Name */}
            <div style={styles.field}>
              <label style={styles.label}>
                Name of the candidate :<span style={styles.req}>*</span>
              </label>
              <input
                style={inputFocusStyle("candidateName")}
                type="text"
                name="candidateName"
                placeholder="Name of the candidate :"
                value={form.candidateName}
                onChange={handleChange}
              />
              {errors.candidateName && (
                <span style={styles.error}>{errors.candidateName}</span>
              )}
            </div>

            {/* Phone */}
            <div style={styles.field}>
              <label style={styles.label}>
                Candidate Phonenumber :<span style={styles.req}>*</span>
              </label>
              <div style={styles.phoneRow}>
                <div style={styles.countryCodeWrap}>
                  <span style={styles.countryLabel}>Country Code</span>
                  <select
                    style={styles.select}
                    name="countryCode"
                    value={form.countryCode}
                    onChange={handleChange}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>{c.label}</option>
                    ))}
                  </select>
                </div>
                <input
                  style={{ ...inputFocusStyle("phoneNumber"), flex: 1 }}
                  type="text"
                  name="phoneNumber"
                  placeholder="Candidate Phonenumber :"
                  maxLength={15}
                  value={form.phoneNumber}
                  onChange={handleChange}
                />
              </div>
              {errors.phoneNumber && (
                <span style={styles.error}>{errors.phoneNumber}</span>
              )}
            </div>

            {/* College */}
            <div style={styles.field}>
              <label style={styles.label}>
                College Name of candidate :<span style={styles.req}>*</span>
              </label>
              <input
                style={inputFocusStyle("collegeName")}
                type="text"
                name="collegeName"
                placeholder="College Name of candidate :"
                value={form.collegeName}
                onChange={handleChange}
              />
              {errors.collegeName && (
                <span style={styles.error}>{errors.collegeName}</span>
              )}
            </div>

            {/* Graduation Year */}
            <div style={styles.field}>
              <label style={styles.label}>
                Year of Graduation:<span style={styles.req}>*</span>
              </label>
              <input
                style={inputFocusStyle("graduationYear")}
                type="text"
                name="graduationYear"
                placeholder="Year of Graduation:"
                maxLength={4}
                value={form.graduationYear}
                onChange={handleChange}
              />
              {errors.graduationYear && (
                <span style={styles.error}>{errors.graduationYear}</span>
              )}
            </div>

            {/* Relationship */}
            <div style={styles.field}>
              <label style={styles.label}>
                Alumni relationship with candidate:<span style={styles.req}>*</span>
              </label>
              <input
                style={inputFocusStyle("relationship")}
                type="text"
                name="relationship"
                placeholder="Alumni relationship with candidate:"
                value={form.relationship}
                onChange={handleChange}
              />
              {errors.relationship && (
                <span style={styles.error}>{errors.relationship}</span>
              )}
            </div>

          </div>

          <div style={styles.cardFooter}>
            <button type="submit" style={styles.submitBtn}>SUBMIT</button>
          </div>
        </form>
      </div>

      {/* Extracted Output Panel */}
      {submitted && (
        <div style={styles.outputPanel}>
          <h2 style={styles.outputTitle}>Extracted Output</h2>
          <div style={styles.outputGrid}>
            {Object.entries(submitted).map(([key, value]) => (
              <div key={key} style={styles.outputItem}>
                <span style={styles.outputKey}>{key}</span>
                <span style={styles.outputValue}>{value}</span>
              </div>
            ))}
          </div>
          <div style={styles.jsonBlock}>
            {JSON.stringify(submitted, null, 2)}
          </div>
        </div>
      )}
    </div>
  );
}