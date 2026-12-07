export default function StudentCard({ name, github }) {
    return (
        <>
            {github && <p>Github: {name}</p>}
            {!github && <p>Nincs Github profil</p>}
        </>
    )
}