import React from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../common/Button';
import './Recruit.scss';

const Recruit = () => {
  const { t } = useTranslation();

  return (
    <section id="recruit" className="recruit">
      <div className="recruit__inner">
        <div className="recruit__head">
          <h2 className="recruit__title">{t('recruit.title')}</h2>
          <p className="recruit__desc">{t('recruit.desc')}</p>
        </div>
        <div className="recruit__buttons">
          <Button href="#" variant="white">
            {t('recruit.jobs')}
          </Button>
          <Button href="#" variant="outline-white">
            {t('recruit.apply')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Recruit;
