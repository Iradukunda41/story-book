// api/courses.js
// Course management — creating, updating, and listing courses.
// Supervisor endpoints require a valid access token (handled by apiRequest).

import { apiRequest } from "./auth";

/* ---------------------------------------
   SUPERVISOR ENDPOINTS
--------------------------------------- */

// Create a new course (Supervisor only)
export function createCourse({ name, code, description, schedule }) {
  return apiRequest("/courses", {
    method: "POST",
    body: { courseName: name, code, description, schedule },
  });
}

// Get the logged-in supervisor's own courses, with enrollment + attendance stats
export function getMyCourses() {
  return apiRequest("/courses/my-courses", {
    method: "GET",
  });
}

// Update a course (Supervisor only — must be the course's owner)
export function updateCourse(id, updates) {
  return apiRequest(`/courses/${id}`, {
    method: "PUT",
    body: updates,
  });
}

// Delete a course (Supervisor only — must be the course's owner)
export function deleteCourse(id) {
  return apiRequest(`/courses/${id}`, {
    method: "DELETE",
  });
}

/* ---------------------------------------
   ANY AUTHENTICATED USER (students + supervisors)
--------------------------------------- */

// List all courses
export function getAllCourses() {
  return apiRequest("/courses", {
    method: "GET",
  });
}

// Get a single course by ID
export function getCourseById(id) {
  return apiRequest(`/courses/${id}`, {
    method: "GET",
  });
}