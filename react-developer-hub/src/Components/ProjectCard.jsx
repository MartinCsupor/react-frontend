import { students } from "../data/students"

export default function ProjectCard({ title, technology, studentId, completed }) {

    const studentName = students.filter(s => s.id == studentId)[0].name

    return (
        <li className="w-100 bg-indigo-100 rounded-2xl p-3">
            <h3 className="font-bold">{title}</h3>
            <p className="text-blue-700">{technology}</p>
            <p>Készítette: {studentName}</p>
            {completed ? <p className="text-green-500 font-semibold">Befejezett projekt</p> : <p className="text-orange-500 font-semibold">Fejlesztés alatt</p>}
        </li>
    )
}
