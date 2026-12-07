export default function UserStatus({ status }) {

    const statusName = status ? "Online" : "Offline"

    return (
        <div>
            {
                statusName
            }
        </div>
    )
}