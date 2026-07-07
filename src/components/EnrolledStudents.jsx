import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getCourseEnrollments } from "../API/enrollments";

export default function EnrolledStudents() {
  const { courseId } = useParams();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadEnrollments() {
    setLoading(true);
    try {
      const result = await getCourseEnrollments(courseId);
      console.log(result);

      const list = result.students || result.enrollments || result;
      setStudents(list);
    } catch (error) {
      console.error(error);
      alert(error.message || "Could not load enrolled students.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEnrollments();
  }, [courseId]);

  if (loading) {
    return <p style={{ textAlign: "center", padding: "40px" }}>Loading students...</p>;
  }

  if (students.length === 0) {
    return (
      <p style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
        No students enrolled in this course yet.
      </p>
    );
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#111827" }}>
        Enrolled Students ({students.length})
      </h2>

      {students.map((student, index) => {
        const id = student.studentId || student.id || student._id || index;

        return (
          <div
            key={id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "linear-gradient(135deg,#2563eb,#4f46e5)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                flexShrink: 0,
              }}
            >
              {(student.email || "?").charAt(0).toUpperCase()}
            </div>

            <span style={{ color: "#111827", fontWeight: "500" }}>
              {student.fullName || student.name || student.email}
            </span>
          </div>
        );
      })}
    </div>
  );
}