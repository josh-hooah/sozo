import React from "react";

const About = () => {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 16 }}>About Sozo</h1>
      <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: 24 }}>
        Sozo is a marketplace for businesses across Africa. We help entrepreneurs showcase their services and connect with customers through a clean, easy-to-use platform.
      </p>

      <div style={{ display: "grid", gap: 20 }}>
        <div style={{ background: "var(--surface)", borderRadius: 24, padding: 24, boxShadow: "0 18px 45px rgba(0,0,0,0.08)" }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>Our mission</h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.7 }}>
            To make it easier for customers to discover trusted local businesses and for companies to build credibility online.
          </p>
        </div>

        <div style={{ background: "var(--surface)", borderRadius: 24, padding: 24, boxShadow: "0 18px 45px rgba(0,0,0,0.08)" }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>What we offer</h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.7 }}>
            Sozo provides business profiles, service listings, contact tools, and easy search to help people find the right companies for their needs.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
