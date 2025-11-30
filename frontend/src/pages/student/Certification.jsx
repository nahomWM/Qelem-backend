// src/pages/student/Certification.jsx
import React, { useState } from "react";
import { useUser } from "../../context/UserContext";
import { students } from "../../assets/data/students.js";

import Search from "../../components/dashboard/Search.jsx";
import Verify_certificate from "../../components/dashboard/student/Verify_certificate.jsx";
import Certificate from "../../components/dashboard/student/Certificate.jsx";

const Certification = () => {
  const { user } = useUser();

  // Get logged in student from students.js
  const studentData = students.find((s) => s.username === user?.username);

  const [searchQuery, setSearchQuery] = useState("");

  if (!studentData) {
    return (
      <div className="text-center mt-20 text-red-600 text-xl">
        Student data not found
      </div>
    );
  }

  // Collect all certificates from the student’s enrolled courses
  const certificates = studentData.applied_courses.map((course) => ({
    course_name: course.course_name,
    ...course.certification,
  }));

  // Filter certificates
  const filteredCertificates = certificates.filter(
    (cert) =>
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.cert_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.course_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      

        {/* LEFT SIDE */}
        <div className="xl:col-span-2 space-y-6">

          {/* Search */}
          <div className="bg-white shadow rounded-xl p-4">
            <Search
              title="Certificates"
              placeholder="Search for certificate..."
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>

          {/* Certificates List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Certificate filtered={filteredCertificates} />
          </div>
        </div>

        {/* RIGHT SIDE
        <div>
          <div className="bg-white shadow rounded-xl p-4">
            <Verify_certificate />
          </div>
        </div> */}
      </div>
    
  );
};

export default Certification;
