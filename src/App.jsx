import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Manufacturing from './components/sections/Manufacturing';
import Business from './components/sections/Business';
import Esg from './components/sections/Esg';
import Recruit from './components/sections/Recruit';
import Pr from './components/sections/Pr';
import TopButton from './components/layout/TopButton';

function App() {
  const lenisRef = useRef(null);
  const { i18n } = useTranslation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ anchors: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [i18n.language]);

  useEffect(() => {
    const onFontsLoaded = () => ScrollTrigger.refresh();
    document.fonts.addEventListener('loadingdone', onFontsLoaded);
    return () => document.fonts.removeEventListener('loadingdone', onFontsLoaded);
  }, []);

  return (
    <>
      <Header lenisRef={lenisRef} />
      <main>
        <Hero />
        <About />
        <Manufacturing />
        <Business />
        <Esg />
        <Recruit />
        <Pr />
      </main>
      <Footer />
      <TopButton />
    </>
  );
}

export default App;
