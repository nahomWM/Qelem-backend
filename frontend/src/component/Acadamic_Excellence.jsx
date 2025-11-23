import React from 'react'

const Acadamic_Excellence = () => {
  return (
  
    <section id="stats" className="stats section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row">
          <div className="col-lg-6">
            <div className="stats-overview" data-aos="fade-right" data-aos-delay="200">
              <h2 className="stats-title">Excellence in Education </h2>
              <p className="stats-description">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris vel ultricies magna. Maecenas finibus convallis turpis, non facilisis justo egestas in. Nulla facilisi. Fusce consectetur, enim eget aliquet volutpat, lacus nulla semper velit.</p>
              <div className="stats-cta">
                <a href="#" className="btn btn-primary">Explore Programs</a>
                
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row g-4">
              <div className="col-md-6">
                <div className="stats-card" data-aos="zoom-in" data-aos-delay="300">
                  <div className="stats-icon">
                    <i className="bi bi-people-fill"></i>
                  </div>
                  <div className="stats-number">
                    <span data-purecounter-start="0" data-purecounter-end="94" data-purecounter-duration="1" className="purecounter"></span>%
                  </div>
                  <div className="stats-label">Graduation Rate</div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="stats-card" data-aos="zoom-in" data-aos-delay="400">
                  <div className="stats-icon">
                    <i className="bi bi-person-workspace"></i>
                  </div>
                  <div className="stats-number">
                    <span data-purecounter-start="0" data-purecounter-end="15" data-purecounter-duration="1" className="purecounter"></span>:1
                  </div>
                  <div className="stats-label">Student-Faculty Ratio</div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="stats-card" data-aos="zoom-in" data-aos-delay="500">
                  <div className="stats-icon">
                    <i className="bi bi-award"></i>
                  </div>
                  <div className="stats-number">
                    <span data-purecounter-start="0" data-purecounter-end="125" data-purecounter-duration="1" className="purecounter"></span>+
                  </div>
                  <div className="stats-label">Academic Programs</div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="stats-card" data-aos="zoom-in" data-aos-delay="600">
                  <div className="stats-icon">
                    <i className="bi bi-cash-stack"></i>
                  </div>
                  <div className="stats-number">$<span data-purecounter-start="0" data-purecounter-end="42" data-purecounter-duration="1" className="purecounter"></span>M
                  </div>
                  <div className="stats-label">Research Funding</div>
                </div>
              </div>
            </div>
          </div>
        </div>

    </div>
    </section>
  )
}

export default Acadamic_Excellence
