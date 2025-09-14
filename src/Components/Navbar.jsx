import React from "react";
import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <nav>
      <h1>Router</h1>
      <main>
        <Link to={"/"}>Home</Link>
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/service"}>Service</Link>
      </main>
    </nav>
  );
};

export default Navbar;
