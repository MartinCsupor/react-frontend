export default function StudentCard({ title, className, favLanguage, githubName }) {
    return (
        <div className="student-card">
            <h2>{title}</h2>
            <p className="student-card-text"><b>Osztály</b>: {className}</p>
            <p className="student-card-text"><b>Kedvenc nyelv</b>: {favLanguage}</p>
            <p className="student-card-text"><b>GitHub</b>: {githubName}</p>
            <hr />
        </div >
    )
}