import GradeResult from "./GradeResult";

export default function StudentCard({ name, className, language, projectFinished, github, score }) {
    return (
        <div className="bg-neutral-200 rounded-2xl p-5 border-2 border-neutral-50">
            <p className="font-bold">{name}</p>
            <p className="font-black text-2xl">{className}</p>
            <p className="font-medium text-blue-500">{language}</p>
            {projectFinished ? <p className="text-green-500 font-semibold">✅ Projekt kész</p> : <p className="text-yellow-600 font-semibold">⌛ Projekt folyamatban</p>}
            {github && <p className="text-green-700 font-semibold">Github: {name}</p>}
            {!github && <p className="text-red-500 font-semibold">Nincs Github profil</p>}
            <GradeResult score={score} />
        </div>
    )
}