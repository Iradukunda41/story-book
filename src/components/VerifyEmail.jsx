import { useState } from "react";
import { verifyEmail, resendVerification } from "../API/auth";

export default function VerifyEmail() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !otp.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const result = await verifyEmail({ email, otp });

      console.log(result);

      alert("✅ Email verified! You can now log in.");

      setEmail("");
      setOtp("");
      // window.location.href = "/login";
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!email.trim()) {
      alert("Enter your email first so we know where to send the code.");
      return;
    }

    setResending(true);

    try {
      await resendVerification({ email });
      alert("📩 A new code has been sent to your email.");
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setResending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      {/* Email */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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

      {/* OTP */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Verification Code
        </label>

        <input
          type="text"
          placeholder="Enter the code from your email"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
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

      {/* Verify button */}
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
        {loading ? "Verifying..." : "✅ Verify Email"}
      </button>

      {/* Resend link */}
      <button
        type="button"
        onClick={handleResend}
        disabled={resending}
        style={{
          padding: "12px",
          border: "1px solid #d1d5db",
          borderRadius: "10px",
          background: "transparent",
          color: "#374151",
          fontSize: "14px",
          fontWeight: "500",
          cursor: resending ? "not-allowed" : "pointer",
        }}
      >
        {resending ? "Sending..." : "Resend code"}
      </button>
    </form>
  );
}