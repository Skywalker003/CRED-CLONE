import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Stats from "../components/Stats"
import Features from "../components/Features"
import About from "../components/About"
import Testimonials from "../components/Testimonials"
import Security from "../components/Security"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <About />
      <Testimonials />
      <Security />
      <Footer />
    </main>
  )
}
