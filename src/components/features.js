const Features = () => {
  const data = [
    {
      icon: "👍",
      title: "Credibility",
      desc: "Crafted interfaces that feel effortless and premium.",
    },
    {
      icon: "📱",
      title: "Visibility",
      desc: "Looks sharp on mobile, tablet, and desktop.",
    },
    {
      icon: "⚙️",
      title: "Accoundtability ",
      desc: "Easily adapt everything to your brand.",
    },
  ];

  return (
    <section className="features">
      <h2 className="section-title">What We Offer</h2>

      <div className="features-grid">
        {data.map((item, i) => (
          <div className="feature-card" key={i}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features