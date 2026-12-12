import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import Logo from '../common/Logo';
import './Header.scss';

const menuIds = ['about', 'manufacturing', 'business', 'esg', 'recruit', 'pr'];

const Header = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const menus = t('header.menus', {
    returnObjects: true,
  });

  const changeLang = (lang) => {
    if (lang === currentLang) return;

    const html = document.documentElement;

    html.classList.add('lang-fade');
    setTimeout(() => {
      i18n.changeLanguage(lang);
      localStorage.setItem('lang', lang);
      html.lang = lang;
      html.classList.remove('lang-fade');
    }, 250);
  };

  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > headerRef.current.offsetHeight);

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header ref={headerRef} className={clsx('site-header', isScrolled && 'is-scrolled')}>
      <div className="site-header__inner">
        <Logo />
        <nav className="site-header__nav">
          <ul>
            {menus.map((menu, index) => (
              <li key={index}>
                <a href={`#${menuIds[index]}`} className="site-header__nav-link">
                  {menu}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__lang">
          <button
            type="button"
            className={clsx('site-header__lang-btn', currentLang === 'ko' && 'is-active')}
            onClick={() => changeLang('ko')}
          >
            KR
          </button>
          <button
            type="button"
            className={clsx('site-header__lang-btn', currentLang === 'en' && 'is-active')}
            onClick={() => changeLang('en')}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
