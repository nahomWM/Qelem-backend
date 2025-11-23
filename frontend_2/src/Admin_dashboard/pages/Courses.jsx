import React, { useState, useEffect } from 'react';
import { fetchCourses, addCourse, updateCourse, deleteCourse } from '../controllers/CourseContoller';
import CourseForm from '../component/CourseForm';
import CourseTable from '../component/CourseTable';
import Search from '../component/Search';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({ type: '', image: '', title: '', description: '', duration: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState(''); // search state

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setLoading(true);
        const data = await fetchCourses();
        setCourses(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadCourses();
  }, []);

  const resetForm = () => {
    setFormData({ type: '', image: '', title: '', description: '', duration: '' });
    setIsEditing(false);
    setEditId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        const updated = await updateCourse(editId, formData);
        setCourses(prev => prev.map(c => (c._id === updated._id ? updated : c)));
      } else {
        const newCourse = await addCourse(formData);
        setCourses(prev => [...prev, newCourse]);
      }
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (course) => {
    setIsEditing(true);
    setEditId(course._id || course.id);
    setFormData({
      type: course.type,
      image: course.image,
      title: course.title,
      description: course.description,
      duration: course.duration,
    });
  };

  const handleDelete = async (id) => {
    try {
      await deleteCourse(id);
      setCourses(prev => prev.filter(c => c._id !== id));
      if (editId === id) resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  // Filter courses based on search query
  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container-fluid mt-4 bg-light">
      <h2 className="mb-3">Courses</h2>
      <h5 className="text-muted mb-4">Manage available courses</h5>

      <CourseForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        isEditing={isEditing}
        resetForm={resetForm}
      />
    <div className='mt-5 p-3 bg-secondary'>
      <Search
        title="Search Courses"
        placeholder="Search by title or type..."
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

    </div>
      
      <CourseTable
        courses={filteredCourses} // show filtered courses
        loading={loading}
        startEdit={startEdit}
        deleteCourse={handleDelete}
      />
    </div>
  );
};

export default Courses;