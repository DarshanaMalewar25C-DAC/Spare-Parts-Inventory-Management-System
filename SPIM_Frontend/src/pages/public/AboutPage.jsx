import React from "react";
import shashiImg from "./images/team/shashi.jpeg";
import darshanaImg from "./images/team/darshana.jpeg";
import nishantImg from "./images/team/nishant.jpg";

const AboutPage = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-5">
            <h1 className="fw-bold mb-3">About Us</h1>
            <p className="lead text-muted">
              Your trusted partner for spare parts inventory management
            </p>
          </div>

          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body p-4">
              <h3 className="mb-3">Our Mission</h3>
              <p className="mb-3">
                We provide a comprehensive digital solution for managing spare parts inventory 
                across automotive, electrical, and electronic industries. Our system streamlines 
                operations for both administrators and customers.
              </p>
              <p className="mb-0">
                Built with modern technology stack including React, Spring Boot, and MySQL, 
                we ensure reliable, secure, and efficient inventory management.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title">For Businesses</h5>
                  <p className="card-text">
                    Complete inventory control with supplier management, 
                    real-time stock tracking, and comprehensive reporting.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title">For Customers</h5>
                  <p className="card-text">
                    Easy browsing, secure checkout, and order tracking 
                    for a seamless shopping experience.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-5 mb-4">
            <h3>Our Team</h3>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card text-center shadow-sm border-0">
                <div className="card-body">
                  <img
                    src={shashiImg}
                    alt="Shashi"
                    className="rounded-circle mb-3"
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                  />
                  <h6>Shashibhushan Mishra</h6>
                  <small className="text-muted">Full-Stack Developer</small>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center shadow-sm border-0">
                <div className="card-body">
                  <img
                    src={darshanaImg}
                    alt="Darshana"
                    className="rounded-circle mb-3"
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                  />
                  <h6>Darshana Malewar</h6>
                  <small className="text-muted">Full-Stack Developer</small>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center shadow-sm border-0">
                <div className="card-body">
                  <img
                    src={nishantImg}
                    alt="Nishant"
                    className="rounded-circle mb-3"
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                  />
                  <h6>Nishant Desle</h6>
                  <small className="text-muted">Full-Stack Developer</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
