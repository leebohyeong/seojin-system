import React from "react";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import Logo from "../common/Logo";
import "./Header.scss";

const menuIds = ["about", "manufacturing", "business", "esg", "recruit", "pr"];

const Header = () => {
  const { t, i18n } = useTranslation();
  const menus = t("header.menus", {
    returnObjects: true,
  });

  const changeLang = (lang) => {
    if (lang == i18n.language) return;

    const html = document.documentElement;

    html.classList.add("lang-fade");
    setTimeout(() => {
      i18n.changeLanguage(lang);
      localStorage.setItem("lang", lang);
      html.lang = lang;
      html.classList.remove("lang-fade");
    }, 250);
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Logo />
        <nav className="site-header__nav">
          <ul>
            {menus.map((menu, index) => (
              <li key={index}>
                <a
                  href={`#${menuIds[index]}`}
                  className="site-header__nav-link"
                >
                  {menu}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__lang">
          <button
            type="button"
            className={i18n.language === "ko" ? "active" : ""}
            onClick={() => changeLang("ko")}
          >
            KR
          </button>
          <button
            type="button"
            className={i18n.language === "en" ? "active" : ""}
            onClick={() => changeLang("en")}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
