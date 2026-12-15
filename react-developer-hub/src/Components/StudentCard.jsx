import SkillBadge from "./SkillBadge"

export default function StudentCard({ name, className, age, image, github, skills, active }) {
    return (
        <div>
            {active ? <p>Elérhető</p> : <p>Nem elérhető</p>}
            <img src={image} alt={name} />
            <h2>{name.toUpperCase()}</h2>
            <p>{className}</p>
            <p>{age}</p>
            <a>{github}</a>
            <div>{skills.map(skill =>
                <SkillBadge skill={skill} />
            )}</div>
            <p>Ismeret technológiák száma: {skills.length}</p>
        </div>
    )
}