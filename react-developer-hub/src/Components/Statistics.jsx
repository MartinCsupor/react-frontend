import { projects } from "../data/projects"
import { students } from "../data/students"

export default function Statistics() {

    const osszesTanulo = students.length

    const aktivTanulok = students.filter(s => s.active).length

    const osszesProjekt = projects.length

    const befejezettProjektek = projects.filter(p => p.completed).length

    return (
        <div>
            <p>Összes tanuló: {osszesTanulo}</p>
            <p>Aktív tanulók: {aktivTanulok}</p>
            <p>Összes projekt: {osszesProjekt}</p>
            <p>Befejezett projektek: {befejezettProjektek}</p>
        </div>
    )
}
