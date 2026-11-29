import React from 'react'
import '../styles/Header.css'
import logo from '../assets/logo.svg'
import { ArrowRight } from 'lucide-react'

const Header = () => {
  return (
    <header className='main-header'>
        <div className='main-header__inner'>
            <a href="#home">
                <img src={logo} alt="brand_logo" className='brand-logo' height={25} width={25}/>
                <span className='brand-name'>habitly</span>
            </a>

            <nav className='navbar'>
                <a href="#features" className='nav-links'>FEATURES</a>
                <a href="#footer" className='nav-links'>CONTACT</a>
                <a href="#pricing" className='nav-links'>PRICING</a>
            </nav>

            <a href="#signUp" className='nav-btn'>Sign Up
                <span aria-hidden='true'><ArrowRight size={16}/></span>
            </a>
        </div>
    </header>
  )
}

export default Header