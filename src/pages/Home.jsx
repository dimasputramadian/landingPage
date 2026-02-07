import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Products from "../components/Products"
import Testimonials from "../components/Testimonials"
import Subscribe from "../components/Subscribe"
import Footer from "../components/Footer"


export default function Home() {
return (
<>
<Navbar />
<main>
<Hero />
<Products />
<Testimonials />
<Subscribe />
</main>
<Footer />
</>
)
}