import React from 'react';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleArrowRight } from '@fortawesome/free-solid-svg-icons';
import 'swiper/css';
import 'swiper/css/navigation';
import './Pr.scss';

const imageFiles = Object.values(
  import.meta.glob('../../assets/images/pr/*.jpg', {
    eager: true,
    import: 'default',
  }),
);

const Pr = () => {
  const { t } = useTranslation();
  const items = t('pr.items', { returnObjects: true });

  return (
    <section id="pr" className="pr">
      <div className="pr__inner">
        <div className="pr__intro">
          <SectionTitle label={t('pr.label')} title={t('pr.title')} desc={t('pr.desc')} />
          <a href="#" className="pr__more">
            {t('pr.link')}
            <FontAwesomeIcon icon={faCircleArrowRight} className="pr__arrow" />
          </a>
        </div>
        <div className="pr__list">
          {items.map((item, i) => (
            <div key={item.title} className="pr__item">
              <img className="pr__img" src={imageFiles[i]} alt="" />
              <div className="pr__text">
                <h2 className="pr__title">{item.title}</h2>
                <p className="pr__date">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pr;
