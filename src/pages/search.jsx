import React, { useMemo, useState } from "react";
import companies from "../data/psuedo_data";
import BusinessCard from "../components/businessCard";

export default function Search() {
  const [query, setQuery] = useState("");

  const filteredCompanies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return companies;

    return companies.filter(({ companyName, ceoName, location, category }) => {
      return (
        companyName.toLowerCase().includes(normalizedQuery) ||
        ceoName.toLowerCase().includes(normalizedQuery) ||
        location.toLowerCase().includes(normalizedQuery) ||
        category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12 }}>Search Companies</h1>
        <p style={{ color: "var(--text-muted)", marginBottom: 20 }}>
          Search by company name, CEO name, location, or category.
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search companies..."
            style={{
              flex: 1,
              minWidth: 240,
              padding: "16px 18px",
              borderRadius: 16,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text)",
              outline: "none",
            }}
          />
          <div style={{ alignSelf: "center", color: "var(--text-muted)" }}>
            {filteredCompanies.length} results
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {filteredCompanies.map((company) => (
          <BusinessCard key={company.id} business={company} />
        ))}
      </div>
    </div>
  );
}
