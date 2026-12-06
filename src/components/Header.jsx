import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import yMark from '../assets/y-mark.svg';
import './Header.css';

function useSectionLink(close) {
  const { pathname } = useLocation();
  return (id) => ({
    href: id === 'top' ? '/' : `/#${id}`,
    onClick: (e) => {
      close();
      if (pathname !== '/') return;
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    },
  });
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setMenuOpen(false);
  const section = useSectionLink(close);

  return (
    <>
      <header className={`tg-header${scrolled ? ' scrolled' : ''}`}>
        <a className="tg-brand" {...section('top')}>
          <img src={yMark} alt="" width={22} height={26} />
          <span>TalentGen</span>
        </a>
        <nav className="tg-nav">
          <a {...section('about')}>About Us</a>
          <a {...section('services')}>Services</a>
          <a {...section('approach')}>Approach</a>
          <Link to="/blog" onClick={close}>Blog</Link>
        </nav>
        <a {...section('cta')} className="btn btn-primary tg-cta-btn">
          Contact Us →
        </a>
        <button className="tg-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </header>

      {menuOpen && (
        <div className="tg-mobile-menu">
          <a {...section('about')}>About Us</a>
          <a {...section('services')}>Services</a>
          <a {...section('approach')}>Approach</a>
          <Link to="/blog" onClick={close}>Blog</Link>
          <a {...section('cta')} className="btn btn-primary" style={{ textAlign: 'center' }}>
            Contact Us →
          </a>
        </div>
      )}
    </>
  );
}
