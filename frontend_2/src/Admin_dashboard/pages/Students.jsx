import React, { useState, useEffect, useMemo } from 'react';

const API_URL = 'https://example.com/api/students'; // Replace with your real API

const Students = () => {
  const [studentsData, setStudentsData] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [newTerm, setNewTerm] = useState('');
  const [newProjectMark, setNewProjectMark] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [editingTerm, setEditingTerm] = useState(null); // { studentId, courseId, index, value }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch students from API
  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to fetch students');
      const data = await res.json();
      setStudentsData(data);
    } catch (err) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const courseTypes = useMemo(() => {
    return Array.from(new Set(studentsData.flatMap(s => (s.applied_courses || []).map(c => c.course_name))));
  }, [studentsData]);

  const filteredStudents = useMemo(() => {
    return studentsData.filter(student => {
      if (courseFilter === 'all') return true;
      return (student.applied_courses || []).some(c => c.course_name === courseFilter);
    });
  }, [studentsData, courseFilter]);

  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
  };

  // === TERMS CRUD via API ===
  const handleAddTerm = async (studentId, courseId) => {
    if (!newTerm.trim()) return;
    try {
      const res = await fetch(`${API_URL}/${studentId}/term`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, term: newTerm.trim() }),
      });
      if (!res.ok) throw new Error('Failed to add term');
      await fetchStudents();
      setNewTerm('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleStartEditTerm = (studentId, courseId, index, value) => {
    setEditingTerm({ studentId, courseId, index, value });
  };

  const handleChangeEditTerm = (value) => {
    setEditingTerm(prev => ({ ...prev, value }));
  };

  const handleSaveEditTerm = async () => {
    if (!editingTerm) return;
    const { studentId, courseId, index, value } = editingTerm;
    if (!value.trim()) return;
    try {
      const res = await fetch(`${API_URL}/${studentId}/term/${index}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, term: value.trim() }),
      });
      if (!res.ok) throw new Error('Failed to update term');
      await fetchStudents();
      setEditingTerm(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTerm = async (studentId, courseId, index) => {
    try {
      const res = await fetch(`${API_URL}/${studentId}/term/${index}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) throw new Error('Failed to delete term');
      await fetchStudents();
      if (editingTerm && editingTerm.studentId === studentId && editingTerm.courseId === courseId && editingTerm.index === index) {
        setEditingTerm(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // === Project Marks ===
  const handleAddProjectMark = async (studentId, courseId) => {
    const mark = parseFloat(newProjectMark);
    if (isNaN(mark) || mark < 0 || mark > 100) return;
    try {
      const res = await fetch(`${API_URL}/${studentId}/project-mark`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, mark }),
      });
      if (!res.ok) throw new Error('Failed to add project mark');
      await fetchStudents();
      setNewProjectMark('');
    } catch (err) {
      console.error(err);
    }
  };

  // === Monthly Payments ===
  const handleConfirmPaymentMonth = async (studentId, courseId) => {
    try {
      const res = await fetch(`${API_URL}/${studentId}/payment`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId }),
      });
      if (!res.ok) throw new Error('Failed to confirm payment');
      await fetchStudents();
    } catch (err) {
      console.error(err);
    }
  };

  const calculateAverage = (marks) => {
    if (!marks || marks.length === 0) return 0;
    return (marks.reduce((sum, m) => sum + m, 0) / marks.length).toFixed(1);
  };

  return (
    <div className="container-fluid mt-4">
      {loading && <div className="alert alert-info">Loading students...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h5>Students List</h5>
              <select className="form-select form-select-sm" value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}>
                <option value="all">All</option>
                {courseTypes.map(type => <option key={type}>{type}</option>)}
              </select>
            </div>
            <div className="card-body p-0">
              <div className="list-group list-group-flush">
                {filteredStudents.map(student => (
                  <div
                    key={student.id}
                    className={`list-group-item list-group-item-action ${selectedStudent?.id === student.id ? 'active' : ''}`}
                    onClick={() => handleStudentSelect(student)}
                    style={{ cursor: 'pointer' }}
                  >
                    <strong>{student.first_name} {student.last_name}</strong>
                    <div>
                      <small className={student.enrolled ? 'text-success' : 'text-danger'}>
                        {student.enrolled ? 'Enrolled' : 'Not Enrolled'}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          {selectedStudent ? (
            <div className="card">
              <div className="card-header bg-success text-white">
                <h5>Student Details: {selectedStudent.first_name} {selectedStudent.last_name}</h5>
              </div>
              <div className="card-body">
                {/* Here you can render profile info, courses, terms, marks, payments like your previous code */}
                {/* Just use the API functions for add/edit/delete */}
                <p>Select a course and manage terms, marks, payments.</p>
              </div>
            </div>
          ) : (
            <div className="card text-center">
              <div className="card-body">Select a student to view details</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Students;
