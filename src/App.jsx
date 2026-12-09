import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Capability from './components/sections/Capability'
import Business from './components/sections/Business'
import Esg from './components/sections/Esg'
import Recruit from './components/sections/Recruit'
import Pr from './components/sections/Pr'


function App() {
  

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <About/>
        <Capability/>
        <Business/>
        <Esg/>
        <Recruit/>
        <Pr/>
      </main>
      <Footer />
    </>
  )
}

export default App
