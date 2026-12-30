import { companyPath, researchPath } from '../site';
import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

export function Brand() {
  return (
    <Link to={companyPath('/')} className="brand" aria-label="Genovo home">
      <img src="/mark.svg" alt="" width="36" height="41" />
      Genovo
    </Link>
  );
}

const menus = {
  Products: [
    ['Asphallea', '/products/asphallea'],
    ['COBOL to Go (planned)', '/products/cobol-to-go'],
    ['All products', '/products'],
  ],
  Company: [
    ['About Genovo', '/about'],
    ['Our team', '/team'],
    ['Blog', '/blog'],
  ],
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<keyof typeof menus | null>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();

  function close() {
    setMenu(null);
    setOpen(false);
  }

  useEffect(close, [location]);
  useEffect(() => {
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);

  function dropdown(name: keyof typeof menus) {
    return (
      <div className="menu-group">
        <button id={name} aria-expanded={menu === name} onClick={() => setMenu(menu === name ? null : name)}>
          {name} <ChevronDown size={14} />
        </button>
        {menu === name && (
          <div className="submenu">
            {menus[name].map(([title, path]) => (
              <NavLink key={path} to={companyPath(path)} end>
                {title}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <header
      className="top"
      ref={header}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        document.getElementById(menu || 'toggle')?.focus();
        if (menu) setMenu(null);
        else close();
      }}
    >
      <div className="wrap mast">
        <Brand />
        <nav id="navigation" aria-label="Main" className={open ? 'show' : ''}>
          {dropdown('Products')}
          <NavLink to={researchPath}>Research</NavLink>
          {dropdown('Company')}
          <NavLink to={companyPath('/careers')}>Careers</NavLink>
          <a className="nav-git" href={SOCIAL_LINKS.github}>
            GitHub <ArrowUpRight size={13} />
          </a>
        </nav>
        <div className="mast-actions">
          <Link to={companyPath('/contact')} className="btn contact-btn">
            Contact
          </Link>
          <button
            id="toggle"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
