import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getCourseRoster } from "../API/enrollments";
import { recordBulkAttendance } from "../API/attendance";

export default function BulkAttendance() {
  const { courseId } = useParams();

  const [students, setStudents] = useState([]);
  const [statuses, setStatuses] = useState({}); // { studentId: true | false }
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function loadRoster() {
    setLoading(true);
    try {
      const result = await getCourseRoster(courseId);
      console.log(result);

      const list = result.students || result.roster || result;
      setStudents(list);

      // Default everyone to present (true)
      const initialStatuses = {};
      list.forEach((student) => {
        const id = student.studentId;
        initialStatuses[id] = true;
      });
      setStatuses(initialStatuses);
    } catch (error) {
      console.error(error);
      alert(error.message || "Could not load the roster.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRoster();
  }, [courseId]);

  function toggleStatus(studentId) {
    setStatuses((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!date) {
      alert("Please select a date.");
      return;
    }

    const records = students.map((student) => {
      const id = student.studentId;
      return { studentId: id, status: Boolean(statuses[id]) }; // true = present, false = absent
    });

    setSubmitting(true);

    try {
      const result = await recordBulkAttendance({ courseId, date, records });
      console.log(result);
      alert("✅ Attendance recorded successfully!");
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <p style={{ textAlign: "center", padding: "40px" }}>Loading roster...</p>;
  }

  if (students.length === 0) {
    return (
      <p style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
        No students enrolled in this course yet.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        maxWidth: "700px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Date
        </label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "16px",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {students.map((student) => {
          const id = student.studentId;
          const isPresent = Boolean(statuses[id]);

          return (
            <div
              key={id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #e5e7eb",
              }}
            >
              <span style={{ fontWeight: "500", color: "#111827" }}>
                {student.fullName || student.name || student.email}
              </span>

              <button
                type="button"
                onClick={() => toggleStatus(id)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "none",
                  fontWeight: "600",
                  cursor: "pointer",
                  background: isPresent ? "#16a34a" : "#dc2626",
                  color: "#fff",
                }}
              >
                {isPresent ? "Present" : "Absent"}
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: "15px",
          border: "none",
          borderRadius: "10px",
          background: submitting
            ? "#9ca3af"
            : "linear-gradient(135deg,#2563eb,#4f46e5)",
          color: "#fff",
          fontSize: "16px",
          fontWeight: "600",
          cursor: submitting ? "not-allowed" : "pointer",
          transition: "0.3s",
        }}
      >
        {submitting ? "Saving..." : "✅ Save Attendance"}
      </button>
    </form>
  );
}