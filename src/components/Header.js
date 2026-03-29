import React from "react";
import logo from "../assets/logo.jpg"; // add logo.png in assets

const Header = () => {
  return (
    <header>
      <div className="logo">
        <img src={logo} alt="LOGO" style={{ height: "40px" }} />
      </div>
      <nav>
        <a href="/">HOME</a>
        <a href="/">SHOP</a>
        <a href="/">ABOUT</a>
        <a href="/">CONTACT US</a>
      </nav>
    </header>
  );
};

export default Header;