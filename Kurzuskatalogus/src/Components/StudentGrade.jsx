export default function StudentGrade({ score }) {

    const grade = score >= 90 ? 5 : score >= 80 ? 4 : score >= 65 ? 3 : score >= 50 ? 2 : 1;

    return (
        <div>Értékelés: {grade}</div>
    )
}
