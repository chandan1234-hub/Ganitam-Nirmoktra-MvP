"use client";
import { useState } from 'react'
import {NavLink} from '@/components/ui/NavLink'
import './Navbar.css'
const Navbar = ({ mobileActions }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <nav className="site-nav" aria-label="Primary navigation">
                <button
                    type="button"
                    className="navbar-toggle"
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    <span className="bar" />
                    <span className="bar" />
                    <span className="bar" />
                </button>
                <ul id="primary-navigation" className={`nav-links${isMenuOpen ? ' is-open' : ''}`}>
                    <li>
                        <NavLink href="/" onClick={() => setIsMenuOpen(false)}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink href="/chat" onClick={() => setIsMenuOpen(false)}>Let's Start</NavLink>
                    </li>
                    <li className="mobile-only-nav-link">
                        <NavLink href="/about" onClick={() => setIsMenuOpen(false)}>About Us</NavLink>
                    </li>
                    <li className="mobile-only-nav-link">
                        <NavLink href="/faq" onClick={() => setIsMenuOpen(false)}>FAQs</NavLink>
                    </li>
                    <li>
                        <NavLink href="/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</NavLink>
                    </li>
                    <li className="mobile-only-nav-link">
                        <NavLink href="/privacy-policy" onClick={() => setIsMenuOpen(false)}>Privacy Policy</NavLink>
                    </li>
                    {mobileActions && (
                        <li className="mobile-auth-actions" onClick={() => setIsMenuOpen(false)}>
                            {mobileActions}
                        </li>
                    )}
                </ul>
        </nav>
    )
}

export default Navbar
