import React from "react";
import "./Navbar.css";
export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-kohly">
        <div className="container d-flex justify-content-center">
          <a className="navbar-brand bigger text-white me-auto" href="#">
            Start React
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active ms-5 mbig text-white" aria-current="page" href="#">
                  Portofolio
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link ms-5 m-4 p-3 mbig text-white" href="#">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link ms-5 m-4 p-3 mbig text-white" href="#">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
