export default function AgeCheck({ age }) {

    const entry = age >= 18 ? "engedélyezve" : "megtagadva"

    return (
        <div>
            <p>Belépés {entry}</p>
        </div>
    )
}
