import StudentGrade from "./StudentGrade";

export default function StudentCard({ name, className, language, projectFinished, github, score }) {
    return (
        <div>
            <p>{name}</p>
            <p>{className}</p>
            <p>{language}</p>
            <p>{projectFinished ? "✅ Projekt kész" : "⌛ Projekt folyamatban"}</p>
            {github && <p>Github: {name}</p>}
            {!github && <p>Nincs Github profil</p>}
            <StudentGrade score={score} />
        </div>
    )
}