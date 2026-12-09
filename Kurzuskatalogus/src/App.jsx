import Footer from "./Components/Footer";
import Header from "./Components/Header";
import StudentCard from "./Components/StudentCard";

export default function App() {
    return (
        <main className="h-screen">
            <Header />
            <div className="flex flex-row flex-wrap gap-5 p-5">
                <StudentCard name="Herczeg András" className="13.D" language="C#" projectFinished={false} github={true} score={89} />
                <StudentCard name="Csupor Martin" className="13.D" language="JavaScript" projectFinished={true} github={true} score={100} />
                <StudentCard name="Kiss Géza" className="9.D" language="Python" projectFinished={false} github={false} score={10} />
            </div>
            <Footer />
        </main>
    )
}
