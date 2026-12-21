import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import SectionTitle from '../common/SectionTitle';
import './Business.scss';

const imageFiles = import.meta.glob('../../assets/images/business/*.jpg', {
  eager: true,
  import: 'default',
});

const Business = () => {
  const { t } = useTranslation();
  const items = t('business.items', { returnObjects: true });
  const [active, setActive] = useState(0);

  return (
    <section id="business" className="business">
      <div className="business__inner">
        <SectionTitle
          label={t('business.label')}
          title={t('business.title')}
          desc={t('business.desc')}
        />

        <ul className="business__panels">
          {items.map((item, i) => (
            <li key={i} className={clsx('business__panel', active === i && 'is-active')}>
              <button
                type="button"
                className="business__button"
                aria-expanded={active === i}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                <img
                  className="business__img"
                  src={imageFiles[`../../assets/images/business/business0${i + 1}.jpg`]}
                  alt=""
                  loading="lazy"
                />
                <span className="business__content">
                  <span className="business__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="business__text">
                    {item.eng && <span className="business__eng">{item.eng}</span>}
                    <strong className="business__name">{item.name}</strong>
                    <span className="business__desc">{item.desc}</span>
                    <span className="business__tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="business__tag">
                          {tag}
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Business;
