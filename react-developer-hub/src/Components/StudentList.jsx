import { students } from "../data/students"
import StudentCard from './StudentCard'

export default function StudentList() {
    return (
        <ul className="flex flex-wrap justify-center gap-5 p-5">
            {students.map(s =>
                <StudentCard
                    key={s.id}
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