import React from 'react';
import { useTranslation } from 'react-i18next';
import Logo from '../common/Logo';
import './Footer.scss';

const menuIds = ['about', 'manufacturing', 'business', 'esg', 'recruit', 'pr'];

const Footer = () => {
  const { t } = useTranslation();
  const menus = t('footer.menus', { returnObjects: true });
  const infos = t('footer.info', { returnObjects: true });
  const addresses = t('footer.addresses', { returnObjects: true });

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__head">
          <Logo />
          <nav className="site-footer__nav">
            <ul className="site-footer__nav-list">
              {menus.map((menu, index) => (
                <li key={index}>
                  <a href={`#${menuIds[index]}`} className="site-footer__nav-link">
                    {menu}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <div className="site-footer__col">
            <p className="site-footer__info">
              {infos.map((info, index) => (
                <span key={index} className="site-footer__info-item">
                  {info}
                </span>
              ))}
            </p>
            <dl className="site-footer__address">
              {addresses.map((address, index) => (
                <div key={index} className="site-footer__address-row">
                  <dt className="site-footer__address-label">{address.label}</dt>
                  <dd className="site-footer__address-value">{address.value}</dd>
                </div>
              ))}
            </dl>
            <p className="site-footer__copyright">{t('footer.copy')}</p>
          </div>
          <a href="#" className="site-footer__privacy">
            {t('footer.privacy')}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
