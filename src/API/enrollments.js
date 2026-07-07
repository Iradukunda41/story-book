// api/enrollments.js
import { apiRequest } from "./auth";

/* ---------------------------------------
   SUPERVISOR ENDPOINTS
--------------------------------------- */

// Get the attendance roster for a course (list of enrolled students, ready for marking attendance)
export function getCourseRoster(courseId) {
  return apiRequest(`/enrollments/course/${courseId}/roster`, {
    method: "GET",
  });
}

// List all students enrolled in a course
export function getCourseEnrollments(courseId) {
  return apiRequest(`/enrollments/course/${courseId}`, {
    method: "GET",
  });
}

/* ---------------------------------------
   STUDENT ENDPOINTS
--------------------------------------- */

// Get all courses the logged-in student is enrolled in
export function getMyEnrollments() {
  return apiRequest("/enrollments/my-enrollments", {
    method: "GET",
  });
}

// Enroll the logged-in student in a course
export function enrollInCourse(courseId) {
  return apiRequest(`/enrollments/${courseId}`, {
    method: "POST",
  });
}

// Unenroll the logged-in student from a course
export function unenrollFromCourse(courseId) {
  return apiRequest(`/enrollments/${courseId}`, {
    method: "DELETE",
  });
}