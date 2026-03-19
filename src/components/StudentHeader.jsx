export default function StudentHeader({ name, studentId, overallAverage }) {
    return (
        <div style={{ marginBottom: "20px" }}>
            <h1>{name}</h1>
            <p>ID: {studentId}</p>

            <h3>Average: {overallAverage}/100</h3>

            {/* Conditional Status */}
            {overallAverage >= 75 && (
                <p style={{ color: "gold" }}>Honour Roll</p>
            )}

            {overallAverage < 50 && (
                <p style={{ color: "red" }}>Needs Improvement</p>
            )}
        </div>
    );
}