export default function Student({ name, present }) {

    const presentStatus = present ? "✅" : "❌"

    return (
        <div>
            <h2 className="profile-name">{presentStatus} {name}</h2>
        </div >
    );
}
