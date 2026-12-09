export default function GradeResult({ score }) {

    const grade = score >= 90 ? 5 : score >= 80 ? 4 : score >= 65 ? 3 : score >= 50 ? 2 : 1;
    const gradeColor = score >= 90 ? "text-green-500" : score >= 80 ? "text-blue-500" : score >= 65 ? "text-yellow-500" : score >= 50 ? "text-orange-500" : "text-red-500";

    return (
        <div className={gradeColor}>Értékelés: {grade}</div>
    )
}
