import Navigation from './Navigation'

export default function Header() {
    return (
        <header className='bg-neutral-800 flex items-center justify-between p-4'>
            <h1 className='text-white font-bold lg:text-2xl'>React Developer Hub</h1>
            <Navigation />
        </header>
    )
}