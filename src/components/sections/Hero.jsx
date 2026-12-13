import React from 'react';
import { useTranslation } from 'react-i18next';
import heroVideo from '../../assets/videos/hero.mp4';
import './Hero.scss';

const Hero = () => {
  const { t } = useTranslation();
  const title = t('hero.intro.title', { returnObjects: true });
  const desc = t('hero.intro.desc', { returnObjects: true });

  return (
    <section className="hero">
      <div className="hero__text">
        <h1 className="hero__title">
          {title[0]} <strong>{title[1]}</strong>
        </h1>
        <p className="hero__desc">
          {desc[0]} <br />
          {desc[1]}
        </p>
      </div>
      <video className="hero__video" src={heroVideo} autoPlay muted loop playsInline />
    </section>
  );
};

export default Hero;
