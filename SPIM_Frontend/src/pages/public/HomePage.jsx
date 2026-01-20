import React from "react";
import heroImage from "./images/team/final.png";

const HomePage = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h1 className="fw-bold mb-4">Spare Parts Inventory Management System</h1>
          <p className="lead mb-3">
            A complete solution to manage suppliers, spare parts, stock levels
            and customer orders for automobile, electrical and electronic shops.
          </p>

        </div>
        <div className="col-md-6 text-center">
          <img
            src={heroImage}
            alt="Spare parts warehouse"
            className="img-fluid rounded shadow"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </div>
      </div>

      {/* Spare Parts Section */}
      <div className="row mt-5">
        <div className="col-12">
          <h2 className="text-center mb-4">Our Spare Parts Categories</h2>
          <p className="text-center text-muted mb-5">
            We offer a comprehensive range of high-quality spare parts for automotive, electrical, and electronic applications. 
            Our inventory includes engine components, brake systems, electrical parts, and hardware accessories to keep your 
            vehicles and equipment running smoothly.
          </p>
        </div>
      </div>

      {/* Spare Parts Images Gallery */}
      <div className="row g-4">
        <div className="col-md-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <div className="mb-3" style={{ fontSize: '4rem' }}>🔧</div>
              <h5>Engine Parts</h5>
              <p className="small text-muted">Pistons, valves, gaskets, filters and engine components</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <div className="mb-3" style={{ fontSize: '4rem' }}>🛞</div>
              <h5>Brake Systems</h5>
              <p className="small text-muted">Brake pads, rotors, calipers and brake fluid</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <div className="mb-3" style={{ fontSize: '4rem' }}>⚡</div>
              <h5>Electrical Parts</h5>
              <p className="small text-muted">Batteries, alternators, starters and wiring</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <div className="mb-3" style={{ fontSize: '4rem' }}>🔩</div>
              <h5>Hardware</h5>
              <p className="small text-muted">Bolts, nuts, screws and fasteners</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;