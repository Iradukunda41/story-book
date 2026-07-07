import { useState } from "react";
import { createCourse } from "../API/courses";

export default function CreateCourse() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !code.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      const result = await createCourse({ name, code, description });

      console.log(result);

      alert("🎉 Course created successfully!");

      setName("");
      setCode("");
      setDescription("");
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
      }}
    >
      {/* Course name */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Course Name
        </label>

        <input
          type="text"
          placeholder="e.g. Introduction to Mathematics"
          value={name}
          onChange={(e) => setName(e.target.value)}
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

      {/* Course code */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Course Code
        </label>

        <input
          type="text"
          placeholder="e.g. MTH101"
          value={code}
          onChange={(e) => setCode(e.target.value)}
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

      {/* Description */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Description
        </label>

        <textarea
          rows={5}
          placeholder="Briefly describe the course..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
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

      {/* Button */}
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
        {loading ? "Creating..." : "📚 Create Course"}
      </button>
    </form>
  );
}