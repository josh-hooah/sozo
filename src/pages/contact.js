import React, { useState } from "react";

const Contact = () => {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (message.trim()) {
      setSent(true);
      setMessage("");
      setTimeout(() => setSent(false), 3000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 16 }}>Contact Us</h1>
      <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: 24 }}>
        Have a question or need help? Send us a message and we will get back to you shortly.
      </p>

      <div style={{ display: "grid", gap: 24, gridTemplateColumns: "1fr" }}>
        <div style={{ background: "var(--surface)", borderRadius: 24, padding: 24, boxShadow: "0 18px 45px rgba(0,0,0,0.08)" }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", marginBottom: 8, color: "var(--text)", fontWeight: 600 }}>Your Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help..."
                style={{
                  width: "100%",
                  minHeight: 140,
                  borderRadius: 16,
                  border: "1px solid var(--border)",
                  padding: 16,
                  background: "var(--bg)",
                  color: "var(--text)",
                  outline: "none",
                  resize: "vertical",
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                padding: "14px 24px",
                borderRadius: 16,
                border: "none",
                background: "var(--accent)",
                color: "var(--cta-text)",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              Send Message
            </button>
            {sent && (
              <p style={{ marginTop: 14, color: "#4ade80" }}>Thanks! Your message has been sent.</p>
            )}
          </form>
        </div>

        <div style={{ background: "var(--surface)", borderRadius: 24, padding: 24, boxShadow: "0 18px 45px rgba(0,0,0,0.08)" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>Get in touch</h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.7 }}>
            Email: support@sozo.com<br />
            Phone: +234 707 528 1191<br />
            Location: Lagos, Nigeria
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
