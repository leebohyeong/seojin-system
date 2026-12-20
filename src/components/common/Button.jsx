import React from 'react';
import clsx from 'clsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import './Button.scss';

const Button = ({ children, href, variant = 'outline', className }) => {
  return (
    <a href={href} className={clsx('button', `button--${variant}`, className)}>
      {children}
      <FontAwesomeIcon icon={faAngleRight} className="button__arrow" />
    </a>
  );
};

export default Button;
