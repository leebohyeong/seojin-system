import React from 'react';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../common/SectionTitle';
import './Esg.scss';

const Esg = () => {
  const { t } = useTranslation();
  const items = t('esg.items', { returnObjects: true });

  return (
    <section id="esg" className="esg">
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
