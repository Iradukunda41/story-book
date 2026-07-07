import { useState, useEffect } from "react";
import { getAttendanceClaims, reviewAttendanceClaim } from "../API/attendance";

export default function AttendanceClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  async function loadClaims() {
    setLoading(true);
    try {
      const result = await getAttendanceClaims();
      console.log(result);
      setClaims(result.claims || result);
    } catch (error) {
      console.error(error);
      alert(error.message || "Could not load attendance claims.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadClaims();
  }, []);

  async function handleReview(id, status) {
    setProcessingId(id);
    try {
      const result = await reviewAttendanceClaim(id, { status });
      console.log(result);
      alert(status === "approved" ? "✅ Claim approved!" : "❌ Claim rejected.");
      loadClaims();
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setProcessingId(null);
    }
  }

  if (loading) {
    return <p style={{ textAlign: "center", padding: "40px" }}>Loading claims...</p>;
  }

  if (claims.length === 0) {
    return (
      <p style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
        No attendance claims right now.
      </p>
    );
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {claims.map((claim) => {
        const id = claim.id || claim._id;
        const isProcessing = processingId === id;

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
            <h3 style={{ margin: "0 0 6px 0", color: "#111827" }}>
              {claim.courseName || claim.studentEmail || "Attendance Claim"}
            </h3>

            {claim.date && (
              <p style={{ margin: "0 0 6px 0", color: "#6b7280" }}>Date: {claim.date}</p>
            )}

            {claim.reason && (
              <p style={{ margin: "0 0 14px 0", color: "#374151" }}>Reason: {claim.reason}</p>
            )}

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => handleReview(id, "approved")}
                disabled={isProcessing}
                style={{
                  flex: 1,
                  padding: "10px 16px",
                  border: "none",
                  borderRadius: "8px",
                  background: isProcessing ? "#9ca3af" : "#16a34a",
                  color: "#fff",
                  fontWeight: "600",
                  cursor: isProcessing ? "not-allowed" : "pointer",
                }}
              >
                Approve
              </button>
              <button
                onClick={() => handleReview(id, "rejected")}
                disabled={isProcessing}
                style={{
                  flex: 1,
                  padding: "10px 16px",
                  border: "none",
                  borderRadius: "8px",
                  background: isProcessing ? "#9ca3af" : "#dc2626",
                  color: "#fff",
                  fontWeight: "600",
                  cursor: isProcessing ? "not-allowed" : "pointer",
                }}
              >
                Reject
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}