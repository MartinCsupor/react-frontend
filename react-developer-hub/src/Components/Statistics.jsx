import { projects } from "../data/projects"
import { students } from "../data/students"

export default function Statistics() {

    const osszesTanulo = students.length

    const aktivTanulok = students.filter(s => s.active).length

    const osszesProjekt = projects.length

    const befejezettProjektek = projects.filter(p => p.completed).length

    return (
        <section className="p-5 lg:px-35">
            <p className="w-full text-lg">Összes tanuló: <span className="font-bold">{osszesTanulo}</span></p>
            <p className="w-full text-lg">Aktív tanulók: <span className="font-bold">{aktivTanulok}</span></p>
            <p className="w-full text-lg">Összes projekt: <span className="font-bold">{osszesProjekt}</span></p>
            <p className="w-full text-lg">Befejezett projektek: <span className="font-bold">{befejezettProjektek}</span></p>
        </section>
    )
}
