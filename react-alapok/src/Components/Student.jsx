export default function Student({ name, className, profession }) {
    return (
        <div className="profile-card">
            <h2 className="profile-name">{name}</h2>
            <h3 className="profile-class">{className}</h3>
            <p className="profile-profession">{profession}</p>
        </div >
    );
}
