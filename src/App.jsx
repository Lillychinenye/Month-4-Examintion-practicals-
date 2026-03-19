import { useState } from "react";
import StudentHeader from "./components/StudentHeader";
import SubjectCard from "./components/SubjectCard";

export default function App() {
    const [search, setSearch] = useState("");

    // Hardcoded data
    const subjects = [
        { id: 1, subject: "Math", grade: 80, teacher: "Mr. John" },
        { id: 2, subject: "English", grade: 65, teacher: "Mrs. Jane" },
        { id: 3, subject: "Science", grade: 45, teacher: "Mr. Smith" },
        { id: 4, subject: "History", grade: 70, teacher: "Mrs. Brown" },
        { id: 5, subject: "Geography", grade: 90, teacher: "Mr. Green" },
    ];

    // Calculate average
    const total = subjects.reduce((sum, s) => sum + s.grade, 0);
    const average = Math.round(total / subjects.length);

    // Filter subjects
    const filteredSubjects = subjects.filter((s) =>
        s.subject.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            {/* Header */}
            <StudentHeader
                name="Lilian Umeoke"
                studentId="STU001"
                overallAverage={average}
            />

            {/* Search Input */}
            <input
                type="text"
                placeholder="Search subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: "8px",
                    width: "100%",
                    marginBottom: "15px",
                }}
            />

            {/* Subject List */}
            {filteredSubjects.length > 0 ? (
                filteredSubjects.map((sub) => (
                    <SubjectCard
                        key={sub.id}
                        subject={sub.subject}
                        grade={sub.grade}
                        teacher={sub.teacher}
                    />
                ))
            ) : (
                <p>No subjects found</p>
            )}
        </div>
    );
}