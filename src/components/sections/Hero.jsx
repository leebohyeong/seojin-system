import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import heroVideo from '../../assets/videos/hero.mp4';
import './Hero.scss';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Hero = () => {
  const { t } = useTranslation();
  const title = t('hero.intro.title', { returnObjects: true });
  const desc = t('hero.intro.desc', { returnObjects: true });
  const expanded = t('hero.expanded.title', { returnObjects: true });

  const heroRef = useRef(null);
  const textRef = useRef(null);
  const videoRef = useRef(null);
  const expandedRef = useRef(null);
  const expandedTitleRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 769px)', () => {
        const startW = () => Math.max(heroRef.current.offsetWidth * 0.46, 600);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '+=150%',
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        tl.to(textRef.current, { autoAlpha: 0, y: -60, duration: 0.4 }, 0)
          .fromTo(
            videoRef.current,
            {
              left: () => (heroRef.current.offsetWidth - startW()) / 2,
              top: '44%',
              width: startW,
              height: () => (startW() * 9) / 16,
            },
            { left: '0%', top: '0%', width: '100%', height: '100%', duration: 1, ease: 'none' },
            0,
          )
          .to(expandedRef.current, { opacity: 1, duration: 0.35 }, 0.85)
          .fromTo(expandedTitleRef.current, { y: 60 }, { y: 0, duration: 0.35 }, 0.85)
          .to({}, { duration: 0.3 }, 1);
      });

      mm.add('(max-width: 768px)', () => {
        gsap.set(
          [textRef.current, videoRef.current, expandedRef.current, expandedTitleRef.current],
          { clearProps: 'all' },
        );
      });
    },
    { scope: heroRef },
  );

  return (
    <section ref={heroRef} className="hero">
      <div ref={textRef} className="hero__text">
        <h1 className="hero__title">
          {title[0]} <strong>{title[1]}</strong>
        </h1>
        <p className="hero__desc">
          {desc[0]} <br />
          {desc[1]}
        </p>
      </div>
      <video
        ref={videoRef}
        className="hero__video"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
      />
      <div ref={expandedRef} className="hero__expanded">
        <h2 ref={expandedTitleRef} className="hero__expanded-title">
          {expanded[0]}
          <br />
          {expanded[1]}
        </h2>
      </div>
    </section>
  );
};

export default Hero;
