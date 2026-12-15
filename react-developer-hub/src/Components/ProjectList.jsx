import { projects } from "../data/projects"
import ProjectCard from './ProjectCard'


export default function ProjectList() {
    return (
        <ul>
            {projects.map(project =>
                <ProjectCard
                    key={project.id}
                    title={project.title}
                    technology={project.technology}
                    studentId={project.studentId}
                    completed={project.completed}
                />
            )}
        </ul>
    )
}