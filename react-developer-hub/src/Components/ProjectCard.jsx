export default function ProjectCard({ title, technology, studentId, completed }) {
    return (
        <div>
            <h2>{title}</h2>
            <p>{technology}</p>
            <p>{studentId}</p>
            <p>{completed}</p>
        </div>
    )
}
