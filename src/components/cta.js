import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="cta">
      <h2>Ready to build something powerful?</h2>
      <p>Let’s Make Your Business Known.</p>
      <Link to="/feed">
        <button className="btn-primary" style={{padding: "5px 10px", border: "none"}}>
          View Feed
        </button>
      </Link>
    </section>
  );
};

export default CTA