export default function Login({ isLoggedIn }) {
    return (
        <div>
            {isLoggedIn ? <h2>Üdvözlünk</h2> : <h2>Kérlek jelentkezz be!</h2>}
        </div>
    )
}
