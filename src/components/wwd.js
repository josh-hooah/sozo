import React from "react";
import logo from '../images/s4-removebg-preview.png'
import { Link } from "react-router-dom";

const WWD = () => {
  return (
    <section className="business">
      <div className="business-container">
        <div className="business-image">
          <img src={logo} alt="business" style={{width:"50vh"}}/>
        </div>

        <div className="business-text">
          <h2>We Turn Ideas Into Products</h2>

          <p>
            We don’t just design. We build experiences that people remember.
          </p>

          <ul>
            <li>✔ Clean architecture</li>
            <li>✔ Scalable systems</li>
            <li>✔ Market-ready execution</li>
          </ul>

          <Link to ="more-info">
            <button className="btn-primary">Learn More</button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WWD