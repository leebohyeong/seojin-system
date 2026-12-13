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

  const heroRef = useRef(null);
  const videoRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1025px)', () => {
        gsap.fromTo(
          videoRef.current,
          {
            left: '27%',
            top: '44%',
            width: '46%',
            height: () => (heroRef.current.offsetWidth * 0.46 * 9) / 16,
          },
          {
            left: '0%',
            top: '0%',
            width: '100%',
            height: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: '+=150%',
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    { scope: heroRef },
  );

  return (
    <section ref={heroRef} className="hero">
      <div className="hero__text">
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
    </section>
  );
};

export default Hero;
