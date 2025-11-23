const API_URL = "http://localhost:4000/courses";

export const fetchCourses = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const addCourse = async (courseData) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(courseData),
  });
  return res.json();
};

export const updateCourse = async (id, courseData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(courseData),
  });
  return res.json();
};

export const deleteCourse = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
