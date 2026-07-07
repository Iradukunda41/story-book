import { useState } from "react";
import { raiseAttendanceClaim } from "../API/attendance";

export default function RaiseClaim() {
  const [courseId, setCourseId] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!courseId.trim() || !date || !reason.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const result = await raiseAttendanceClaim({ courseId, date, reason });

      console.log(result);

      alert("📨 Claim submitted! Your supervisor will review it.");

      setCourseId("");
      setReason("");
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        maxWidth: "500px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#111827" }}>Raise an Attendance Claim</h2>

      {/* Course ID */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Course ID
        </label>

        <input
          type="text"
          placeholder="Paste the course ID"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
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

      {/* Date */}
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

      {/* Reason */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Reason
        </label>

        <textarea
          rows={4}
          placeholder="Explain why your attendance wasn't recorded..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            resize: "vertical",
            fontSize: "16px",
            lineHeight: "1.6",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "15px",
          border: "none",
          borderRadius: "10px",
          background: loading
            ? "#9ca3af"
            : "linear-gradient(135deg,#2563eb,#4f46e5)",
          color: "#fff",
          fontSize: "16px",
          fontWeight: "600",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "0.3s",
        }}
      >
        {loading ? "Submitting..." : "📨 Submit Claim"}
      </button>
    </form>
  );
}