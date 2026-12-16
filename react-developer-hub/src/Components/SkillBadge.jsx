export default function SkillBadge({ skill }) {
    return (
        <div className="flex justify-center items-center bg-white rounded-lg px-2 py-1">
            <p className="font-bold">{skill}</p>
        </div>
    )
}