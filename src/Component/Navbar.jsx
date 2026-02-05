import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "/public/logo-GdqARQRt.png";



export default function Navbar() {
  const [isOpen, setIsopen] = useState(false);
  return (
    <nav className="navbar navbar-expand-md bg-black  fixed  left-0 top-0 z-50 fixed-top">
      <div className="container d-md-flex align-items-md-center justify-content-md-around ">
        <Link className="navbar-brand" to="/">
          <div className="d-flex  align-items-center gap-2 w-25">
            <img src={logo} alt="عدسة" className="w-100" />
            <div className="d-flex flex-column">
              <span className="text-white fw-bolder">عدسة</span>
              <span className="text-warning fw-light fa-xs mt-2 d-none d-md-inline">عالم التصوير الجغرافي</span>
            </div>
          </div>
        </Link>
        <button
          onClick={() => setIsopen(!isOpen)}
          className={`navbar-toggler shadow-none  ${isOpen ? "" : "collapsed"}`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""} d-md-flex justify-content-center`}
          id="navbarNavAltMarkup"
        >
          <div className="navbar-nav bg-dark-gray p-3 mt-3 border-gray m-md-0 p-md-1 ">
            <NavLink
              className="nav-link px-2 m-1 text-gray "
              aria-current="page"
              to="/"
              onClick={() => setIsopen(false)}
            >
              الرئيسية
            </NavLink>
            <NavLink
              className="nav-link px-2 m-1 text-gray"
              to="/blog"
              onClick={() => setIsopen(false)}
            >
              المدونة
            </NavLink>
            <NavLink
              className="nav-link px-2 m-1 text-gray"
              to="/us"
              onClick={() => setIsopen(false)}
            >
              من نحن
            </NavLink>
            <Link
              className="text-decoration-none rounded-5 bg-orange text-white text-center mt-2 p-3 hover d-md-none"
              to="/blog"
              onClick={() => setIsopen(false)}
            >
              ابدأ القراءة
            </Link>
          </div>
        </div>
        <div className="text-gray icon-search d-md-flex justify-content-center align-items-center m-2 d-none"><i className="fa-solid fa-search"></i></div>
        <Link
          className="text-decoration-none rounded-5 bg-orange text-white text-center p-3 px-4 hover d-none d-md-block"
          to="/blog"
          onClick={() => setIsopen(false)}
        >
          ابدأ القراءة
        </Link>
      </div>
    </nav>
  )
}


