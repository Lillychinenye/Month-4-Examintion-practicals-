import { useState } from "react";

export default function SubjectCard({ subject, grade, teacher }) {
    const [expanded, setExpanded] = useState(false);

    const isPass = grade >= 50;

    return (
        <div
            style={{
                borderLeft: `6px solid ${isPass ? "green" : "red"}`,
                padding: "10px",
                marginBottom: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
            }}
        >
            <h3>{subject}</h3>
            <p>Grade: {grade}/100</p>

            {/* Pass / Fail Badge */}
            <span
                style={{
                    color: "white",
                    backgroundColor: isPass ? "green" : "red",
                    padding: "4px 8px",
                    borderRadius: "5px",
                    fontSize: "12px",
                }}
            >
                {isPass ? "Pass" : "Fail"}
            </span>

            <br /><br />

            {/* Expand Button */}
            <button onClick={() => setExpanded(!expanded)}>
                {expanded ? "Hide Details" : "Show Details"}
            </button>

            {/* Teacher Info */}
            {expanded && <p>Teacher: {teacher}</p>}
        </div>
    );
}