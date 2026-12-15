import './App.css'
import Header from './Components/Header'
import StudentList from './Components/StudentList'
import ProjectList from './Components/ProjectList'
import ProjectCard from './Components/ProjectCard'

function App() {

    return (
        <main>
            <Header />

            <StudentList />

            <ProjectList>
                <ProjectCard />
            </ProjectList>

        </main>
    )
}

export default App
