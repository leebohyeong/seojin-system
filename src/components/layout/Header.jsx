import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import Logo from '../common/Logo';
import './Header.scss';

const menuIds = ['about', 'manufacturing', 'business', 'esg', 'recruit', 'pr'];

const Header = ({ lenisRef }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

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

  const menus = t('header.menus', {
    returnObjects: true,
  });

  const headerRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  const langButtons = (
    <>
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
    </>
  );

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > headerRef.current.offsetHeight);

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const pcMediaQuery = window.matchMedia('(min-width: 1025px)');

    const onChange = (e) => {
      if (e.matches) setIsOpen(false);
    };

    pcMediaQuery.addEventListener('change', onChange);
    return () => pcMediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isOpen) lenis.stop();
    else lenis.start();
  }, [isOpen, lenisRef]);

  return (
    <header
      ref={headerRef}
      className={clsx('site-header', isScrolled && 'is-scrolled', isOpen && 'is-open')}
    >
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
        <div className="site-header__lang">{langButtons}</div>
        <button
          type="button"
          className="site-header__toggle"
          aria-label={t(isOpen ? 'common.menuClose' : 'common.menuOpen')}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="site-header__toggle-line" />
          <span className="site-header__toggle-line" />
          <span className="site-header__toggle-line" />
        </button>
      </div>

      <div className="site-header__dim" onClick={closeMenu} />

      <div className="site-header__panel">
        <nav className="site-header__panel-nav">
          <ul>
            {menus.map((menu, index) => (
              <li key={index}>
                <a
                  href={`#${menuIds[index]}`}
                  className="site-header__panel-link"
                  onClick={closeMenu}
                >
                  {menu}
                  <FontAwesomeIcon icon={faAngleRight} className="site-header__panel-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__panel-lang">{langButtons}</div>
      </div>
    </header>
  );
};

export default Header;
