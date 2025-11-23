import React, { useState } from 'react';
import Search from '../component/Search';
import Verify_certificate from '../component/Verify_certificate';
import Certificate from '../component/Certificate';

const Certification = ({ student }) => {
  
  const [searchQuery, setSearchQuery] = useState('');

  // Collect all certifications from courses
  const certificate = student.applied_courses.map(course => course.certification);

  // Filter certificates based on search query
  const filtered = certificate.filter(cert =>
    cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cert.cert_id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container-fluid bg-light min-vh-100">
      <div className="row">
        <div className="col-12 col-xl-8">
           <div className="card mb-4">
            <div className="card-body">
           <Search placeholder={"Search for Certificate ..."} title={"Certificates "} searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
           </div>
           </div>

          <div className="row">
             <Certificate filtered={filtered}/>
          </div>
        </div>

        <div className="col-12 col-xl-4">
          <Verify_certificate />
        </div>
      </div>
    </div>
  );
};

export default Certification;
