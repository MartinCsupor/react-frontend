import './App.css'
import Header from './Components/Header'
import StudentCard from './Components/StudentCard'
import CourseCard from './Components/CourseCard'
import Footer from './Components/Footer'

function App() {

    return (
        <main>
            <Header />
            <div className='containers-container'>
                <div className='student-card-container'>
                    <StudentCard title="Csupor Martin" className="13.D" favLanguage="JavaScript" githubName="MartinCsupor" />
                    <StudentCard title="Kiss Péter" className="13.A" favLanguage="JavaScript" githubName="kissp" />
                    <StudentCard title="Nagy Anna" className="13.A" favLanguage="TypeScript" githubName="nagyanna" />
                    <StudentCard title="Tóth Gábor" className="13.B" favLanguage="Python" githubName="tgabor" />
                </div>
                <div className='course-card-container'>
                    <CourseCard course="React" teacher="Foki Zoltán" hoursCount="32" />
                    <CourseCard course="Backend" teacher="Szőcs Gábor" hoursCount="28" />
                </div>
            </div>
            <Footer />
        </main>
    )
}

export default App