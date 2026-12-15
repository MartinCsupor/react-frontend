import { students } from "../data/students"
import StudentCard from './StudentCard'

export default function StudentList() {
    return (
        <ul>
            {students.map(s =>
                <StudentCard
                    key={s.name}
                    name={s.name}
                    className={s.className}
                    age={s.age}
                    image={s.image}
                    github={s.github}
                    skills={s.skills}
                    active={s.active}
                />
            )}
        </ul>
    )
}