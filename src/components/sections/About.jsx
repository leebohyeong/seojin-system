import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';
import './About.scss';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const About = () => {
  const { t } = useTranslation();
  const title = t('about.title', { returnObjects: true });
  const desc = t('about.desc', { returnObjects: true });
  const stats = t('about.stats', { returnObjects: true });

  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const nums = sectionRef.current.querySelectorAll('.about__stat-num');

      nums.forEach((el) => {
        const target = Number(el.dataset.value);
        const obj = { v: 0 };

        el.textContent = '0';

        gsap.to(obj, {
          v: target,
          duration: 1.5,
          ease: 'power1.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString();
          },
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="about" className="about">
      <div className="about__inner">
        <div className="about__head">
          <div className="about__intro">
            <SectionTitle label={t('about.label')} title={title} />
            <Button href="#" className="about__button">
              {t('about.button')}
            </Button>
          </div>
          <div className="about__desc">
            {desc.map((text, i) => (
              <p key={i} className="about__desc-text">
                {text}
              </p>
            ))}
          </div>
        </div>

        <ul className="about__stats">
          {stats.map((stat) => (
            <li key={stat.label} className="about__stat">
              <p className="about__stat-value">
                <span className="about__stat-num" data-value={stat.num}>
                  {stat.num.toLocaleString()}
                </span>
                <span className="about__stat-unit">{stat.unit}</span>
              </p>
              <p className="about__stat-label">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
