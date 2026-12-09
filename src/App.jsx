import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Manufacturing from './components/sections/Manufacturing'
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
        <Manufacturing/>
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
