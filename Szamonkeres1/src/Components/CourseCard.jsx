export default function CourseCard({ course, teacher, hoursCount }) {
    return (
        <div className="course-card">
            <p> {course} • {teacher} • {hoursCount} óra</p>
        </div>
    )
}