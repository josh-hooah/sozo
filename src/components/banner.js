import React, {useState, useEffect} from "react";
import { Link } from "react-router-dom";


const Banner = () => {
  const [loggedIn, setLoggedIn] = useState(false)

  useEffect (() =>{
  const user =  localStorage.getItem('sozo_user')
    setLoggedIn(!!user)
  }, [])

  return (
    <section className="home">
      <div>
        <h2>
          Welcome to <span style={{ color: "#00f0ff" }}>SOZO</span>
        </h2>
        <h1>Powering the Next Era of Business.</h1>
        <h3>BUILD . CONNECT . GROW </h3>

        <div className="home_btns">
          {
            !loggedIn ? (
          <>
            <Link to="/signup">
              <button className="btn-primary">Join Sozo</button>
            </Link>
            <Link to='/search'>
              <button className="btn-default">Search Businesses</button>
            </Link>
          </>
            ) : (
          <Link to="/dashboard">
              <button className="btn-primary">View Dashboard</button>
            </Link>
            )
          }
          <Link to="/feed">
            <button className="btn-default">View Feed</button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;