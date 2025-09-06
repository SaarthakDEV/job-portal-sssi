import './App.css';
import axios from "axios";
import { useEffect, useState } from 'react';
import Job from './components/Job.jsx';

function App() {

  const [jobs, setJobs] = useState([]);
  const [update, setUpdate] = useState(true);
  const [filter, setFilter] = useState({
    title: "",
    location: "",
    company: ""
  })
  const [show, setShow] = useState(-1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  })
  const [jobShow, setJobShow] = useState(false)
  const [jobData, setJobData] = useState({
    title: "",
    location: "",
    salary: "",
    company: ""
  })

  const [resume, setResume] = useState(null)


  const retrieveAllJobs = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/jobs`);
      setJobs(response.data)
    } catch (err) {

    }
  }

  const handleFormChange = (e) => {
    const { name, value} = e.target;

    setForm(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleChange = (e) => {
    const { name, value} = e.target;

    setFilter(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleJobDataChange = (e) => {
    const { name, value} = e.target;

    setJobData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("myFile", resume, resume.name);
    formData.append("name", form.name)
    formData.append("email", form.email)
    formData.append("phone", form.phone)
    formData.append("filename", resume.name)
    const response = await axios.post(`${process.env.REACT_APP_API_URL}/api/jobs/` + show, formData)
    setForm({
      name: "",
      email: "",
      phone: "",
    })
    setResume(null)
  }

  const handleUpload = (e) => {
      const selectedFile = e.target.files[0];
      setResume(selectedFile)
  }

  const handleSearch = async () => {
    try{
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/jobs`, {
        params: {
          title: filter.title,
          location: filter.location,
          company: filter.company
        }
      });

      setJobs(response.data)
    }catch(err){

    }
  }

  const handleJobAdd = async () => {
    const { title, location, salary, company} = jobData
    const payload = {
      title,
    location,
    salary,
    company
    }
    await axios.post(`http://localhost:5000/api/add`, payload);
    setJobShow(false);
    setUpdate(prev => !prev)
  }

  const clearFilters = () => {
    setFilter({
      title: "",
      location: "",
      company: ""
    });
  };

  useEffect(() => {
    retrieveAllJobs()
  }, [update])
  return (
    <div className="min-vh-100">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h1 className="display-4 fw-bold mb-3 text">
                  <i className="fas fa-briefcase me-3"></i>
                  Recruit
                </h1>
                <p className="lead mb-4 text">Find your dream job or post opportunities for talented professionals</p>
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="stats-card p-3 text-center text">
                      <h3 className="mb-0">{jobs.length}+</h3>
                      <small>Active Jobs</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="stats-card p-3 text-center text">
                      <h3 className="mb-0">500+</h3>
                      <small>Companies</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="stats-card p-3 text-center text">
                      <h3 className="mb-0">10k+</h3>
                      <small>Applications</small>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 text-end">
                <button
                  onClick={() => setJobShow(true)}
                  className="btn btn-light btn-lg rounded-pill px-4"
                >
                  <i className="fas fa-plus me-2"></i>
                  Post a Job
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="container py-5">
          {/* Search Section */}
          <div className="card search-card border-0 mb-5">
            <div className="card-body p-4">
              <h2 className="card-title mb-4">
                <i className="fas fa-search text-primary me-3"></i>
                Search Jobs
              </h2>
              
              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    <i className="fas fa-briefcase me-2"></i>Job Title
                  </label>
                  <input
                    className="form-control"
                    type="search"
                    name="title"
                    value={filter.title}
                    onChange={handleChange}
                    placeholder="e.g. Software Engineer"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    <i className="fas fa-map-marker-alt me-2"></i>Location
                  </label>
                  <input
                    className="form-control"
                    type="search"
                    name="location"
                    value={filter.location}
                    onChange={handleChange}
                    placeholder="e.g. San Francisco"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    <i className="fas fa-building me-2"></i>Company
                  </label>
                  <input
                    className="form-control"
                    type="search"
                    name="company"
                    value={filter.company}
                    onChange={handleChange}
                    placeholder="e.g. Google"
                  />
                </div>
              </div>
              
              <div className="d-flex gap-3">
                <button
                  className="btn btn-primary px-4"
                  onClick={handleSearch}
                >
                  <i className="fas fa-search me-2"></i>Search Jobs
                </button>
                <button
                  className="btn btn-outline-secondary px-4"
                  onClick={clearFilters}
                >
                  <i className="fas fa-times me-2"></i>Clear Filters
                </button>
              </div>
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="mb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="mb-0 text">
                <i className="fas fa-list me-3 text-primary"></i>
                Available Jobs ({jobs.length})
              </h3>
            </div>
            
            <div className="row">
              {jobs.map(job => (
                <Job key={job.id} data={job} setShow={setShow} />
              ))}
            </div>
            
            {jobs.length === 0 && (
              <div className="text-center py-5">
                <i className="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 className="text-muted">No jobs found</h4>
                <p className="text-muted">Try adjusting your search filters</p>
              </div>
            )}
          </div>

          {/* Application Modal */}
          {show !== -1 && (
            <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header border-0 pb-0">
                    <h4 className="modal-title">
                      <i className="fas fa-paper-plane text-primary me-3"></i>
                      Apply for Job
                    </h4>
                    <button
                      className="close-btn"
                      onClick={() => setShow(-1)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                  <div className="modal-body p-4">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-user me-2"></i>Full Name
                        </label>
                        <input
                          className="form-control"
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleFormChange}
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-envelope me-2"></i>Email
                        </label>
                        <input
                          className="form-control"
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleFormChange}
                          placeholder="Enter your email"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-phone me-2"></i>Phone
                        </label>
                        <input
                          className="form-control"
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleFormChange}
                          placeholder="Enter your phone number"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-file-pdf me-2"></i>Resume
                        </label>
                        <input
                          className="form-control"
                          type="file"
                          name="resume"
                          onChange={handleUpload}
                          accept=".pdf,.doc,.docx"
                        />
                      </div>
                    </div>
                    
                    {resume && (
                      <div className="alert alert-info mt-3">
                        <i className="fas fa-check-circle me-2"></i>
                        File selected: {resume.name}
                      </div>
                    )}
                  </div>
                  <div className="modal-footer border-0 pt-0">
                    <button
                      className="btn btn-outline-secondary me-2"
                      onClick={() => setShow(-1)}
                    >
                      Cancel
                    </button>
                    <button
                      className="btn btn-primary px-4"
                      onClick={handleSubmit}
                    >
                      <i className="fas fa-paper-plane me-2"></i>
                      Submit Application
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Job Posting Modal */}
          {jobShow && (
            <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header border-0 pb-0">
                    <h4 className="modal-title">
                      <i className="fas fa-plus text-success me-3"></i>
                      Post a New Job
                    </h4>
                    <button
                      className="close-btn"
                      onClick={() => setJobShow(false)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                  <div className="modal-body p-4">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-briefcase me-2"></i>Job Title
                        </label>
                        <input
                          className="form-control"
                          type="text"
                          name="title"
                          value={jobData.title}
                          onChange={handleJobDataChange}
                          placeholder="e.g. Senior Developer"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-building me-2"></i>Company
                        </label>
                        <input
                          className="form-control"
                          type="text"
                          name="company"
                          value={jobData.company}
                          onChange={handleJobDataChange}
                          placeholder="e.g. TechCorp"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-map-marker-alt me-2"></i>Location
                        </label>
                        <input
                          className="form-control"
                          type="text"
                          name="location"
                          value={jobData.location}
                          onChange={handleJobDataChange}
                          placeholder="e.g. New York, NY"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-dollar-sign me-2"></i>Salary Range
                        </label>
                        <input
                          className="form-control"
                          type="text"
                          name="salary"
                          value={jobData.salary}
                          onChange={handleJobDataChange}
                          placeholder="e.g. $80k - $120k"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer border-0 pt-0">
                    <button
                      className="btn btn-outline-secondary me-2"
                      onClick={() => setJobShow(false)}
                    >
                      Cancel
                    </button>
                    <button
                      className="btn btn-success px-4"
                      onClick={handleJobAdd}
                    >
                      <i className="fas fa-plus me-2"></i>
                      Post Job
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
  );
}

export default App;
