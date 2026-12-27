import React from 'react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight, faCircleArrowRight } from '@fortawesome/free-solid-svg-icons';
import SectionTitle from '../common/SectionTitle';
import 'swiper/css';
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
            <FontAwesomeIcon icon={faCircleArrowRight} className="pr__more-icon" />
          </a>
          <div className="pr__nav">
            <button type="button" className="pr__nav-btn pr__prev" aria-label={t('common.prev')}>
              <FontAwesomeIcon icon={faAngleLeft} />
            </button>
            <button type="button" className="pr__nav-btn pr__next" aria-label={t('common.next')}>
              <FontAwesomeIcon icon={faAngleRight} />
            </button>
          </div>
        </div>

        <Swiper
          className="pr__list"
          modules={[Navigation]}
          navigation={{ prevEl: '.pr__prev', nextEl: '.pr__next' }}
          slidesPerView="auto"
          spaceBetween={20}
          breakpoints={{ 1025: { spaceBetween: 24 } }}
        >
          {items.map((item, i) => (
            <SwiperSlide key={item.title} className="pr__item">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="pr__card">
                <div className="pr__thumb">
                  <img className="pr__img" src={imageFiles[i]} alt="" />
                </div>
                <h3 className="pr__title">{item.title}</h3>
                <p className="pr__date">{item.date}</p>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Pr;
