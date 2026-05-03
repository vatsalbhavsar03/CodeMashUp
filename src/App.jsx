import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import TechStack from './components/TechStack'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="site">
      <Navbar />
      <Hero />
      <Services />
      <TechStack />
      <Process />
      <Contact />
      <Footer />
    </div>
  )
}
