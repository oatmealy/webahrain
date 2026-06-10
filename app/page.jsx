import ContactBar from '@/components/ContactBar'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Pricing from '@/components/Pricing'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import PreorderModal from '@/components/PreorderModal'
import ClientInit from '@/components/ClientInit'

export default function Home() {
  return (
    <>
      <div id="cursor-dot" className="cursor-dot" />
      <div id="cursor-ring" className="cursor-ring" />

      <ContactBar />
      <div className="site-bar">
        <Nav />
      </div>

      <PreorderModal />

      <Hero />
      <Portfolio />
      <Services />
      <Pricing />
      <About />
      <Contact />
      <Footer />

      <ClientInit />
    </>
  )
}
