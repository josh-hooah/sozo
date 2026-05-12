import React from "react";
import Banner from "../components/banner";
import Features from "../components/features";
import WWD from "../components/wwd";
import Footer from "../components/footer";
import CTA from "../components/cta";

const Home = () => {
  return (
    <div>
      <Banner />
      <Features />
      <WWD />
      <CTA />
    </div>
  );
}

export default Home;