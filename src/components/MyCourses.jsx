import { useState, useEffect } from "react";
import { getMyCourses, updateCourse, deleteCourse } from "../API/courses";

export default function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    loadCourses();
  }, []);

  async function loadCourses() {
    setLoading(true);
    try {
      const result = await getMyCourses();
      console.log(result);
      setCourses(result.courses || result); // adjust depending on actual response shape
    } catch (error) {
      console.error(error);
      alert(error.message || "Could not load your courses.");
    } finally {
      setLoading(false);
    }
  }

  function startEditing(course) {
    setEditingId(course.id || course._id);
    setEditName(course.courseName);
    setEditDescription(course.description || "");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditName("");
    setEditDescription("");
  }

  async function handleUpdate(id) {
    if (!editName.trim()) {
      alert("Please enter a course name.");
      return;
    }

    try {
      const result = await updateCourse(id, { courseName: editName, description: editDescription });
      console.log(result);
      alert("✅ Course updated successfully!");
      cancelEditing();
      loadCourses();
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm("Are you sure you want to delete this course?");
    if (!confirmed) return;

    try {
      await deleteCourse(id);
      alert("🗑️ Course deleted.");
      loadCourses();
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    }
  }

  if (loading) {
    return <p style={{ textAlign: "center", padding: "40px" }}>Loading your courses...</p>;
  }

  if (courses.length === 0) {
    return (
      <p style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
        You haven't created any courses yet.
      </p>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        maxWidth: "700px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      {courses.map((course) => {
        const id = course.id || course._id;
        const isEditing = editingId === id;

        return (
          <div
            key={id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              padding: "20px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            {isEditing ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db",
                    fontSize: "16px",
                  }}
                />
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db",
                    fontSize: "16px",
                    resize: "vertical",
                  }}
                />
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => handleUpdate(id)}
                    style={{
                      flex: 1,
                      padding: "10px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#2563eb",
                      color: "#fff",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEditing}
                    style={{
                      flex: 1,
                      padding: "10px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      background: "transparent",
                      cursor: "pointer",
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 style={{ margin: "0 0 6px 0", color: "#111827" }}>{course.courseName}</h3>
                {course.code && (
                  <p style={{ margin: "0 0 6px 0", color: "#6b7280" }}>Code: {course.code}</p>
                )}
                {course.description && (
                  <p style={{ margin: "0 0 14px 0", color: "#374151" }}>{course.description}</p>
                )}

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => startEditing(course)}
                    style={{
                      padding: "10px 16px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#16a34a",
                      color: "#fff",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(id)}
                    style={{
                      padding: "10px 16px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#dc2626",
                      color: "#fff",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}