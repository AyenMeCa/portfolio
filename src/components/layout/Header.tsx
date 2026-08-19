'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Links de navegación
  const navLinks = [
    { label: 'About', href: '/about' },
    { label: 'Work', href: '/work' },
    { label: 'Lab', href: '/lab' },
    { label: 'Contact', href: '/contact' },
  ];

  // Verificar si un link es activo
  const isActive = (href: string) => pathname === href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border-light bg-bg">
      <nav className="flex items-center justify-between px-gutter py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-lg font-bold font-grotesk text-text hover:text-accent transition-colors"
        >
          Ayen
        </Link>

        {/* Navegación Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-manrope transition-colors ${
                  isActive(link.href)
                    ? 'text-accent'
                    : 'text-text hover:text-accent'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botón Hamburger - Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 z-51"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`w-6 h-0.5 bg-text transition-all ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-text transition-all ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-text transition-all ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </nav>

      {/* Menú Mobile Overlay */}
      {menuOpen && (
        <div className="md:hidden border-t border-border-light bg-bg">
          <ul className="flex flex-col px-gutter py-8 gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base font-manrope transition-colors ${
                    isActive(link.href)
                      ? 'text-accent'
                      : 'text-text hover:text-accent'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}