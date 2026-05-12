import { Link } from "react-router-dom";

export default function BusinessCard({ business }) {
  return (
    <div style={{ background: "var(--surface)", color: "var(--text)", borderRadius: 24, boxShadow: "0 12px 32px rgba(0,0,0,0.08)", padding: 20, border: "1px solid var(--border)", transition: "transform 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h2 style={{ fontWeight: 600, fontSize: 18 }}>{business.companyName}</h2>
          <p style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 8 }}>
            {business.category}
          </p>
          <p style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 4 }}>
            {business.location}
          </p>
          <p style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 4 }}>
            CEO: {business.ceoName}
          </p>
        </div>

        <span
          style={{
            padding: "6px 12px",
            color: "#ffffff",
            borderRadius: 9999,
            fontSize: 12,
            backgroundColor: "#166534",
          }}
        >
          Verified
        </span>
      </div>

      <Link
        to={`/business/${business.id}`}
        style={{ display: "inline-block", marginTop: 20, fontSize: 14, fontWeight: 500, color: "var(--accent)" }}
      >
        View Profile →
      </Link>
    </div>
  );
}