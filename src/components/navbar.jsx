import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="nav-container">
      <h2 className="logo">React Shop</h2>

      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/addproduct" className="nav-link">Add Product</Link>
        {/* <Link to="/editproduct/:id" className="nav-link">Edit Product</Link> */}
      </div>
    </nav>
  );
};

export default Navbar;


