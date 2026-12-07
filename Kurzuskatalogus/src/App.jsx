import Footer from "./Components/Footer";
import Header from "./Components/Header";
import StudentCard from "./Components/StudentCard";

export default function App() {
    return (
        <main>
            <Header />
            <StudentCard name="Herczeg András" className="13.D" language="JavaScript" projectFinished={false} github={true} score={99} />
            <StudentCard name="Csupor Martin" className="13.D" language="JavaScript" projectFinished={true} github={true} score={100} />
            <StudentCard name="Kiss Géza" className="9.D" language="Python" projectFinished={false} github={false} score={10} />
            <Footer />
        </main>
    )
}
