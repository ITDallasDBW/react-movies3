import React from "react";
import logoPic from "../assets/movieLogo.1.png";
import titlePic from "../assets/wtmShowtime.3.png";

const Header = () => {
  const resetHome = () => {
    sessionStorage.removeItem('apiResp');
    window.location.reload();
  };

  return (
        <>
      <header>
        <div className="navbar">
          <div className="logo" id="Home" onClick={resetHome}>
            <a href="/" className="homeLink">
              <img src={logoPic} alt="" className="logo__img" />
            </a>
          </div>
          <div className="navlinks">
            <a href="/" className="link__hover--effect">
              Home
            </a>
            <a href="/Movie.jsx" className="link__hover--effect">
              To Movie Info
            </a>
            <a href="mailto" className="btn__contact">
              Contact
            </a>
          </div>
        </div>
        <figure>
          <img src={titlePic} alt="" className="title" />
        </figure>
      </header>
    </>

  )
};

export default Header;
