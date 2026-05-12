import { useParams } from "react-router-dom";
import { useState } from "react";
import companies from "../data/psuedo_data";

export default function BusinessProfile() {
  const { id } = useParams();
  const numericId = Number(id);
  const company = companies.find((item) => item.id === numericId);
  const [rating, setRating] = useState(0);
  const [query, setQuery] = useState("");
  const [report, setReport] = useState("");
  const [querySubmitted, setQuerySubmitted] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [catalogue, setCatalogue] = useState([
    "https://via.placeholder.com/300x300?text=Business+Image+1",
    "https://via.placeholder.com/300x300?text=Business+Image+2",
    "https://via.placeholder.com/300x300?text=Business+Image+3",
    "https://via.placeholder.com/300x300?text=Business+Image+4",
  ]);

  if (!company) {
    return (
      <div className="max-w-3xl mx-auto py-10 px-4">
        <div style={{ backgroundColor: "var(--surface)", color: "var(--text)", borderRadius: 32, boxShadow: "0 18px 45px rgba(0,0,0,0.08)", padding: 24 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700 }}>Company not found</h1>
          <p style={{ marginTop: 12, color: "var(--text-muted)" }}>
            The company profile you requested does not exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div style={{ backgroundColor: "var(--surface)", color: "var(--text)", borderRadius: 32, boxShadow: "0 18px 45px rgba(0,0,0,0.08)", overflow: "hidden" }}>
        <img src={company.imageUrl} alt={company.companyName} style={{ width: "100%", height: 320, objectFit: "cover" }} />
        <div style={{ padding: 32 }}>
          <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12 }}>{company.companyName}</h1>
          <p style={{ marginBottom: 20, color: "var(--text-muted)", fontSize: 16 }}>
            {company.category} · {company.location}
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 24 }}>
            <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 20, padding: 18 }}>
              <p style={{ marginBottom: 6, color: "var(--text-muted)", fontSize: 12 }}>CEO</p>
              <p style={{ fontSize: 16, fontWeight: 600 }}>{company.ceoName}</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 20, padding: 18 }}>
              <p style={{ marginBottom: 6, color: "var(--text-muted)", fontSize: 12 }}>Location</p>
              <p style={{ fontSize: 16, fontWeight: 600 }}>{company.location}</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 20, padding: 18 }}>
              <p style={{ marginBottom: 6, color: "var(--text-muted)", fontSize: 12 }}>Category</p>
              <p style={{ fontSize: 16, fontWeight: 600 }}>{company.category}</p>
            </div>
          </div>

          <p style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
            This is the profile page for {company.companyName}. You can contact the CEO, explore services, and see more details about the business.
          </p>

          <div style={{ marginTop: 30, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button style={{ padding: "14px 22px", borderRadius: 24, color: "#ffffff", backgroundColor: "#166534", border: "none", cursor: "pointer" }}>
              Call Seller
            </button>
            <button style={{ padding: "14px 22px", borderRadius: 24, border: "1px solid var(--border)", color: "var(--text)", background: "transparent", cursor: "pointer" }}>
              WhatsApp
            </button>
          </div>

          {/* CATALOGUE SECTION */}
          <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Catalogue</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
              {catalogue.map((image, index) => (
                <div
                  key={index}
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid var(--border)",
                    aspectRatio: "1/1",
                  }}
                >
                  <img
                    src={image}
                    alt={`Catalogue ${index + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      cursor: "pointer",
                      transition: "transform 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                  />
                </div>
              ))}
            </div>
            {catalogue.length === 0 && (
              <p style={{ color: "var(--text-muted)", fontSize: 14 }}>No catalogue images yet.</p>
            )}
          </div>

          {/* STAR RATING */}
          <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Rate this business</h3>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  style={{
                    fontSize: 32,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    opacity: star <= rating ? 1 : 0.3,
                    transition: "opacity 0.2s",
                  }}
                >
                  ★
                </button>
              ))}
              {rating > 0 && <span style={{ marginLeft: 12, color: "var(--text-muted)" }}>({rating}/5)</span>}
            </div>
          </div>

          {/* QUERY SESSION */}
          <div style={{ marginTop: 32, paddingTop: 32, borderTop: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Ask a question</h3>
            <textarea
              placeholder="Ask anything about this business..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 12,
                border: "1px solid var(--border)",
                backgroundColor: "rgba(255,255,255,0.05)",
                color: "var(--text)",
                fontSize: 14,
                fontFamily: "inherit",
                minHeight: 100,
                resize: "vertical",
              }}
            />
            <button
              onClick={() => {
                if (query.trim()) {
                  setQuerySubmitted(true);
                  setQuery("");
                  setTimeout(() => setQuerySubmitted(false), 3000);
                }
              }}
              style={{
                marginTop: 12,
                padding: "10px 20px",
                borderRadius: 8,
                backgroundColor: "var(--accent)",
                color: "var(--cta-text)",
                border: "none",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              Submit Question
            </button>
            {querySubmitted && <p style={{ marginTop: 8, color: "#4ade80", fontSize: 14 }}>✓ Question submitted!</p>}
          </div>

          {/* REPORT SESSION */}
          <div style={{ marginTop: 32, paddingTop: 32, borderTop: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Report an issue</h3>
            <textarea
              placeholder="Report any issues or concerns about this business..."
              value={report}
              onChange={(e) => setReport(e.target.value)}
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 12,
                border: "1px solid var(--border)",
                backgroundColor: "rgba(255,255,255,0.05)",
                color: "var(--text)",
                fontSize: 14,
                fontFamily: "inherit",
                minHeight: 100,
                resize: "vertical",
              }}
            />
            <button
              onClick={() => {
                if (report.trim()) {
                  setReportSubmitted(true);
                  setReport("");
                  setTimeout(() => setReportSubmitted(false), 3000);
                }
              }}
              style={{
                marginTop: 12,
                padding: "10px 20px",
                borderRadius: 8,
                backgroundColor: "#ef4444",
                color: "#ffffff",
                border: "none",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              Submit Report
            </button>
            {reportSubmitted && <p style={{ marginTop: 8, color: "#fbbf24", fontSize: 14 }}>✓ Report submitted!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
