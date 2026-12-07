import ControlPanel from "./ControlPanel"
import UserModifications from "./UserModifications"

export default function AdminPanel({ isAdmin }) {
    return (
        <div>
            {isAdmin ? (
                <>
                    <ControlPanel />
                    <UserModifications />
                </>
            ) : (
                <p>Nincs jogosultságod!</p>
            )}
        </div>
    );
}
