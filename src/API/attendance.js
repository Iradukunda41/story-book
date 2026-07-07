// api/attendance.js
// Attendance management — bulk recording, stats, corrections, and claims.
// All Supervisor Area endpoints require a valid access token (handled by apiRequest).

import { apiRequest } from "./auth";

/* ---------------------------------------
   SUPERVISOR ENDPOINTS
--------------------------------------- */

// Record attendance for multiple students at once
// records: array like [{ studentId: "...", status: "present" }, ...]
export function recordBulkAttendance({ courseId, date, records }) {
  return apiRequest("/attendance/bulk", {
    method: "POST",
    body: { courseId, date, records },
  });
}

// Get all attendance records for a course
export function getCourseAttendance(courseId) {
  return apiRequest(`/attendance/course/${courseId}`, {
    method: "GET",
  });
}

// Get attendance statistics for a course
export function getCourseAttendanceStats(courseId) {
  return apiRequest(`/attendance/course/${courseId}/stats`, {
    method: "GET",
  });
}

// Correct a single attendance record's status
export function updateAttendance(id, updates) {
  return apiRequest(`/attendance/${id}`, {
    method: "PUT",
    body: updates,
  });
}

// Delete an attendance record
export function deleteAttendance(id) {
  return apiRequest(`/attendance/${id}`, {
    method: "DELETE",
  });
}

// List all attendance claims for the supervisor's courses
export function getAttendanceClaims() {
  return apiRequest("/attendance/claims", {
    method: "GET",
  });
}

// Approve or reject an attendance claim
export function reviewAttendanceClaim(id, { status }) {
  return apiRequest(`/attendance/claims/${id}`, {
    method: "PUT",
    body: { status }, // e.g. "approved" or "rejected"
  });
}

/* ---------------------------------------
   STUDENT ENDPOINTS
--------------------------------------- */

// Get the logged-in student's full attendance history
export function getMyAttendance() {
  return apiRequest("/attendance/my-attendance", {
    method: "GET",
  });
}

// Get the logged-in student's attendance for one course
export function getMyAttendanceForCourse(courseId) {
  return apiRequest(`/attendance/my-attendance/${courseId}`, {
    method: "GET",
  });
}

// Get the logged-in student's overall attendance stats
export function getMyAttendanceStats() {
  return apiRequest("/attendance/my-stats", {
    method: "GET",
  });
}

// Get the logged-in student's attendance stats for one course
export function getMyAttendanceStatsForCourse(courseId) {
  return apiRequest(`/attendance/my-stats/${courseId}`, {
    method: "GET",
  });
}

// Raise a claim for unrecorded attendance
export function raiseAttendanceClaim({ courseId, date, reason }) {
  return apiRequest("/attendance/claim", {
    method: "POST",
    body: { courseId, date, reason },
  });
}