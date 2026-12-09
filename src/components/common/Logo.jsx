import React from 'react'
import logoWhite from '../../assets/images/common/logo_white.svg'
import './Logo.scss'

const Logo = () => {
  return (
    <a href="#" className='site-logo'>
      <img src={logoWhite} alt="서진시스템" />
    </a>
  )
}

export default Logo