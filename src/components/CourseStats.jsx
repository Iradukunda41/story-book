import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getCourseAttendanceStats } from "../API/attendance";

export default function CourseStats() {
  const { courseId } = useParams();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadStats() {
    setLoading(true);
    try {
      const result = await getCourseAttendanceStats(courseId);
      console.log(result);
      setStats(result);
    } catch (error) {
      console.error(error);
      alert(error.message || "Could not load attendance stats.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, [courseId]);

  if (loading) {
    return <p style={{ textAlign: "center", padding: "40px" }}>Loading stats...</p>;
  }

  if (!stats) {
    return (
      <p style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
        No stats available for this course yet.
      </p>
    );
  }

  const { overall, perStudent } = stats;

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#111827", margin: 0 }}>
        {stats.courseName}
      </h2>

      {/* Overall summary card */}
      <div
        style={{
          background: "linear-gradient(135deg,#2563eb,#4f46e5)",
          borderRadius: "14px",
          padding: "24px",
          color: "#fff",
          display: "flex",
          justifyContent: "space-around",
          textAlign: "center",
        }}
      >
        <div>
          <div style={{ fontSize: "28px", fontWeight: "700" }}>{overall.total}</div>
          <div style={{ fontSize: "13px", opacity: 0.85 }}>Total Sessions</div>
        </div>
        <div>
          <div style={{ fontSize: "28px", fontWeight: "700" }}>{overall.present}</div>
          <div style={{ fontSize: "13px", opacity: 0.85 }}>Present</div>
        </div>
        <div>
          <div style={{ fontSize: "28px", fontWeight: "700" }}>{overall.absent}</div>
          <div style={{ fontSize: "13px", opacity: 0.85 }}>Absent</div>
        </div>
        <div>
          <div style={{ fontSize: "28px", fontWeight: "700" }}>{overall.attendanceRate}%</div>
          <div style={{ fontSize: "13px", opacity: 0.85 }}>Attendance Rate</div>
        </div>
      </div>

      {/* Per-student breakdown */}
      <div>
        <h3 style={{ color: "#374151", marginBottom: "12px" }}>Per Student</h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {perStudent.map((student) => (
            <div
              key={student.studentId}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #e5e7eb",
              }}
            >
              <span style={{ color: "#111827", fontWeight: "500" }}>{student.email}</span>

              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <span style={{ color: "#16a34a", fontSize: "14px" }}>
                  ✓ {student.stats.present}
                </span>
                <span style={{ color: "#dc2626", fontSize: "14px" }}>
                  ✗ {student.stats.absent}
                </span>
                <span
                  style={{
                    fontWeight: "700",
                    color: student.stats.attendanceRate >= 75 ? "#16a34a" : "#dc2626",
                    minWidth: "48px",
                    textAlign: "right",
                  }}
                >
                  {student.stats.attendanceRate}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}