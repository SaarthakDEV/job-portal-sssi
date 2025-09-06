import React from "react";

const Job = ({ data, setShow }) => {
  return (

      <div className="col-lg-4 col-md-6 mb-4">
    <div className="card h-100 shadow-sm border-0 job-card">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <span className="badge bg-secondary rounded-pill">Active</span>
          <i className="fas fa-briefcase text-primary"></i>
        </div>
        
        <h5 className="card-title text-dark fw-bold mb-3">{data.title}</h5>
        
        <div className="job-details mb-4 flex-grow-1">
          <div className="d-flex align-items-center mb-2">
            <i className="fas fa-building text-muted me-2"></i>
            <small className="text-muted">{data.company}</small>
          </div>
          <div className="d-flex align-items-center mb-2">
            <i className="fas fa-map-marker-alt text-muted me-2"></i>
            <small className="text-muted">{data.location}</small>
          </div>
          {data.salary && (
            <div className="d-flex align-items-center">
              <i className="fas fa-dollar-sign text-success me-2"></i>
              <small className="text-success fw-semibold">{data.salary}</small>
            </div>
          )}
        </div>
        
        <button 
          onClick={() => setShow(data.id || Math.random())}
          className="btn btn-primary w-100 rounded-pill"
        >
          <i className="fas fa-paper-plane me-2"></i>
          Apply Now
        </button>
      </div>
    </div>
  </div>





      
  );
};

export default Job;
