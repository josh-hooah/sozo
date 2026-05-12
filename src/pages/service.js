import React from "react";

const Service = () => {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 16 }}>Our Services</h1>
      <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: 24 }}>
        Sozo supports a broad range of business services so customers can quickly discover the best providers in their area.
      </p>

      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {[
          { title: "Business Listings", description: "Create a profile, show services, and get discovered online." },
          { title: "Search Optimization", description: "Rank higher in local searches and bring more leads." },
          { title: "Customer Connections", description: "Receive inquiries directly from interested customers." },
          { title: "Trusted Profiles", description: "Build credibility with reviews and service details." },
        ].map((service) => (
          <div
            key={service.title}
            style={{ background: "var(--surface)", borderRadius: 24, padding: 24, boxShadow: "0 18px 45px rgba(0,0,0,0.08)" }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>{service.title}</h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.7 }}>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
