import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import About from "../components/About"
import Testimonials from "../components/Testimonials"
import InstagramSection from "../components/Instagram"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import Catalog from "../components/Catalog"


export default function Home() {
    return (
        <main className="bg-[#FAF7F2] overflow-hidden">
            <Navbar />
            <Hero />
            <Catalog />
            <About />
            <Testimonials />
            <InstagramSection />
            <Contact />
            <Footer />
        </main>
    )
}