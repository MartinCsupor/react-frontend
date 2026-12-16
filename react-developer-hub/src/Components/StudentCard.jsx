import SkillBadge from "./SkillBadge"

export default function StudentCard({ name, className, age, image, github, skills, active }) {
    return (
        <li className="w-100 bg-indigo-100 rounded-2xl p-3">
            {active ? <p className="text-green-500 font-semibold">Aktív tanuló</p> : <p className="text-red-500 font-semibold">Inaktív tanuló</p>}
            <img src={image} alt={name} className="rounded-full w-50 h-50 mx-auto" />
            <h2 className="font-semibold">{name.toUpperCase()}</h2>
            <p className="italic">{className}</p>
            <p>{age} éves</p>
            {github !== "" ? <a className="underline text-indigo-600" href={`https://github.com/${github}`} target="_blank">{github}</a> : <p className="text-red-400">Nincs GitHub-profil</p>}
            {skills.length >= 3 && <p className="text-green-600 font-black text-center">Kiemelet tanuló</p>}
            <div className="flex justify-evenly items-center py-2">{skills.map((skill, id) =>
                <SkillBadge key={id} skill={skill} />
            )}</div>
            <p>Ismert technológiák száma: <span className="font-bold">{skills.length}</span></p>
        </li>
    )
}