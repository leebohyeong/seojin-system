import React from "react";
import logoWhite from "../../assets/images/common/logo_white.svg";
import logoBlack from "../../assets/images/common/logo_black.svg";
import "./Logo.scss";

const Logo = () => {
  return (
    <a href="#top" className="logo" aria-label="서진시스템">
      <img src={logoWhite} alt="" />
      <img src={logoBlack} alt="" />
    </a>
  );
};

export default Logo;
