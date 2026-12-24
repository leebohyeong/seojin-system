import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import './TopButton.scss';

const TopButton = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const about = document.getElementById('about');
    if (!about) return;

    const onScroll = () => setIsVisible(about.getBoundingClientRect().top < window.innerHeight / 2);

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="#top"
      className={clsx('site-top', isVisible && 'is-visible')}
      aria-label={t('common.top')}
    >
      <FontAwesomeIcon icon={faArrowUp} />
    </a>
  );
};

export default TopButton;
