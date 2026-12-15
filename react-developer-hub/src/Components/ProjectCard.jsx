export default function ProjectCard({ title, technology, studentId, completed }) {
    return (
        <div>
            <h2>{title}</h2>
            <p>{technology}</p>
            <p>{studentId}</p>
            {completed ? <p>Befejezett projekt</p> : <p>Fejlesztés alatt</p>}
        </div>
    )
}
