import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import SectionTitle from '../common/SectionTitle';
import './Manufacturing.scss';

// 폴더의 jpg를 모두 불러온다 → { 경로: 실제 주소 } 객체
const imageFiles = import.meta.glob('../../assets/images/manufacturing/*.jpg', {
  eager: true,
  import: 'default',
});

// getImage(5, 4) → step05_04.jpg
const getImage = (step, num) => {
  const name = `step${String(step).padStart(2, '0')}_${String(num).padStart(2, '0')}`;
  return imageFiles[`../../assets/images/manufacturing/${name}.jpg`];
};

const Manufacturing = () => {
  const { t } = useTranslation();
  const steps = t('manufacturing.steps', { returnObjects: true });
  const [active, setActive] = useState(0);
  // 탭을 누를 때마다 바뀌는 값 → 같은 탭을 눌러도 게이지가 처음부터 다시 참
  const [restart, setRestart] = useState(0);

  const goNext = () => setActive((prev) => (prev + 1) % steps.length);

  const handleTabClick = (i) => {
    setActive(i);
    setRestart((prev) => prev + 1);
  };

  return (
    <section id="manufacturing" className="manufacturing">
      <div className="manufacturing__inner">
        <SectionTitle
          label={t('manufacturing.label')}
          title={t('manufacturing.title')}
          desc={t('manufacturing.desc')}
        />
        <div className="manufacturing__contents">
          <div className="manufacturing__tabs" role="tablist">
            {steps.map((step, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                id={`mf-tab-${i}`}
                aria-selected={active === i}
                aria-controls="mf-panel"
                className={clsx('manufacturing__tab', active === i && 'is-active')}
                onClick={() => handleTabClick(i)}
              >
                <span className="manufacturing__dot">
                  <span className="manufacturing__line">
                    {active === i && (
                      <span
                        key={`${active}-${restart}`}
                        className="manufacturing__gauge"
                        onAnimationEnd={goNext}
                      />
                    )}
                  </span>
                </span>
                <span className="manufacturing__step">STEP {String(i + 1).padStart(2, '0')}</span>
                <strong className="manufacturing__name">{step.name}</strong>
                <span className="manufacturing__sub">{step.sub}</span>
              </button>
            ))}
          </div>

          <ul
            key={active}
            id="mf-panel"
            role="tabpanel"
            aria-labelledby={`mf-tab-${active}`}
            className="manufacturing__cards"
          >
            {steps[active].cards.map((card, i) => (
              <li key={card.name} className="manufacturing__card">
                <div className="manufacturing__card-img">
                  <img src={getImage(active + 1, i + 1)} alt="" loading="lazy" />
                </div>
                <strong className="manufacturing__card-name">{card.name}</strong>
                <p className="manufacturing__card-desc">{card.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Manufacturing;
