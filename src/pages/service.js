import React from "react";

const Service = () => {
  const services = [
    { title: "Business Listings", description: "Create a profile, show services, and get discovered online." },
    { title: "Search Optimization", description: "Rank higher in local searches and bring more leads." },
    { title: "Customer Connections", description: "Receive inquiries directly from interested customers." },
    { title: "Trusted Profiles", description: "Build credibility with reviews and service details." },
  ];

  return (
    <section className="feed">
      <div className="section-heading">
        <h2>Our Services</h2>
        <p>
          Sozo supports a broad range of business services so customers can quickly discover the best providers in their area.
        </p>
      </div>

      <div className="feed-grid">
        {services.map((service) => (
          <article className="feed-card" key={service.title}>
            <div className="feed-card-body">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Service;
