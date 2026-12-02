import Student from "./Components/Student"
import ProductCard from "./Components/ProductCard"
import './App.css'

export default function App() {
    return (
        <main>
            {/* <Header />
            <StudentList />
            <Footer /> */}

            <Student name="Csupor Martin" className="13.D" profession="hgf" />
            <Student name="Herczeg András Gábor" className="13.D" profession="Pávörliftőr" />
            <Student name="János" className="9.A" profession="Tanuló" />

            <div className="product-container">
                <ProductCard
                    title="Apple iPhone 15"
                    description="128 GB tárhely, 48 MP kamera, Super Retina XDR kijelző."
                    price="299 990 Ft"
                    imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9gQF9fgzn6P4RwjbXeZLTXvxPuiXba37FeG5ksw8Y6g&s=10"
                    inStock={true}
                />

                <ProductCard
                    title="Samsung Galaxy S24"
                    description="256 GB tárhely, AMOLED kijelző, kiváló kamerarendszer."
                    price="249 990 Ft"
                    imageUrl="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSmdKPDZijpn3tPmoZEF2Ul83I7ytiMGiU5DKAuFjJKBTON52M-PtJJXju2ZB1PANPXu7fLl6_lF1xm6OmR2An9KAADYNrv4QQXpdPTz20DOyN1GAqHeQxoMyClUVbzYeSA3bMf2Q&usqp=CAc"
                    inStock={true}
                />

                <ProductCard
                    title="Sony WH-1000XM5"
                    description="Prémium vezeték nélküli fejhallgató aktív zajszűréssel."
                    price="119 990 Ft"
                    imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPuuLxVd3E-KigKUdCCAciEYtF8PhZR_GCtcgCp7P41w&s=10"
                    inStock={false}
                />
            </div>
        </main>
    )
}