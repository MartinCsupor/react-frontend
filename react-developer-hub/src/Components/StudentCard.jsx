import SkillBadge from "./SkillBadge"

export default function StudentCard({ name, className, age, image, github, skills, active }) {
    return (
        <div>
            {active ? <p>Aktív tanuló</p> : <p>Inaktív tanuló</p>}
            <img src={image} alt={name} />
            <h2>{name.toUpperCase()}</h2>
            <p>{className}</p>
            <p>{age}</p>
            {github !== "" ? <a href={`https://github.com/${github}`}>{github}</a> : <p>Nincs GitHub-profil</p>}
            {skills.length >= 3 && <p>Kiemelet tanuló</p>}
            <div>{skills.map((id, skill) =>
                <SkillBadge key={id} skill={skill} />
            )}</div>
            <p>Ismeret technológiák száma: {skills.length}</p>
        </div>
    )
}