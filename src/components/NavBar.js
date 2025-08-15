import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-dark/70 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 grid grid-cols-3 items-center">
        {/* Left spacer (keeps center alignment symmetrical even without logo) */}
        <div></div>
        <nav className="hidden md:flex items-center gap-1 justify-center col-start-2">
          {links.map(l => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </nav>
        <button aria-label="menu" className="md:hidden justify-self-end col-start-3" onClick={() => setOpen(!open)}>
          {open ? <FiX size={24}/> : <FiMenu size={24}/>}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-2">
          {links.map(l => (
            <a key={l.href} href={l.href} className="nav-link" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
