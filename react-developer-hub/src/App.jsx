import Header from './Components/Header'
import StudentList from './Components/StudentList'
import ProjectList from './Components/ProjectList'
import Statistics from './Components/Statistics'
import Footer from './Components/Footer'

function App() {

    return (
        <main className='min-h-screen flex flex-col'>

            <Header />

            <section>
                <StudentList />
            </section>

            <section>
                <ProjectList />
            </section>

            <section>
                <Statistics />
            </section>

            <Footer />

        </main>
    )
}

export default App
