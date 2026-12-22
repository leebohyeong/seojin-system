import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SectionTitle from '../common/SectionTitle';
import './Esg.scss';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Esg = () => {
  const { t } = useTranslation();
  const items = t('esg.items', { returnObjects: true });
  console.log(items);
  console.log(items[0].letter);

  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray('.esg__item').forEach((item) => {
        gsap.fromTo(
          item.querySelector('.esg__letter'),
          { color: '#cfd2d6' },
          {
            color: '#0a7cff',
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              end: 'top 40%',
              scrub: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="esg" className="esg">
      <div className="esg__inner">
        <div className="esg__intro">
          <SectionTitle label={t('esg.label')} title={t('esg.title')} desc={t('esg.desc')} />
        </div>

        <ul className="esg__list">
          {items.map((item) => (
            <li key={item.letter} className="esg__item">
              <span className="esg__letter">{item.letter}</span>
              <div className="esg__content">
                {item.eng && <p className="esg__eng">{item.eng}</p>}
                <h3 className="esg__name">{item.name}</h3>

                <ul className="esg__tags">
                  {item.tags.map((tag) => (
                    <li key={tag} className="esg__tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Esg;
