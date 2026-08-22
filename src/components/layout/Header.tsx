'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { socialLinks } from '@/data/socialLinks';
import { NavItem } from '@/types';

const navItems: NavItem[] = [
  { label: 'Home', href: '/', key: 'home' },
  { label: 'About', href: '/about', key: 'about' },
  { label: 'Work', href: '/work', key: 'work' },
  { label: 'Lab', href: '/lab', key: 'lab' },
  { label: 'Contact', href: '/contact', key: 'contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between bg-bg border-b border-border-light px-[clamp(20px,5vw,44px)] py-[22px]">
        <Link
          href="/"
          className="font-grotesk text-sm font-semibold tracking-label uppercase text-text no-underline"
        >
          Ayen Medina Camargo
        </Link>

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="site-menu-panel"
          className="flex items-center gap-3 bg-transparent border border-border-hover rounded-minimal px-4 py-[9px] text-text font-mono text-xs tracking-mono cursor-pointer"
        >
          <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
          <span className="relative w-3.5 h-[11px] inline-block">
            <span
              className="absolute left-0 w-3.5 h-px bg-accent transition-all duration-[0.25s] ease-in-out"
              style={{
                top: isOpen ? '5px' : '0px',
                transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
              }}
            />
            <span
              className="absolute left-0 w-3.5 h-px bg-accent transition-all duration-[0.25s] ease-in-out"
              style={{
                top: isOpen ? '5px' : '10px',
                transform: isOpen ? 'rotate(-45deg)' : 'rotate(0deg)',
              }}
            />
          </span>
        </button>
      </header>

      {/* role="dialog" + aria-modal: mejora de accesibilidad no presente en el
          diseño original, no cambia nada visual. */}
      <nav
        id="site-menu-panel"
        aria-hidden={!isOpen}
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? true : undefined}
        className="fixed inset-0 z-[99] bg-bg flex flex-col justify-center px-[clamp(24px,8vw,120px)] pt-[120px] pb-[60px] transition-[opacity,transform] duration-[0.32s] ease-in-out"
        style={{
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transform: isOpen ? 'translateY(0)' : 'translateY(-14px)',
        }}
      >
        {navItems.map((item, i) => {
          const active = isActive(item.href);
          const delay = isOpen ? i * 0.045 : 0;

          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
              className="flex items-baseline gap-5 w-fit py-4 border-b border-white/[0.06] no-underline"
              style={{
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? 'translateY(0)' : 'translateY(10px)',
                transition: `opacity 0.36s ease ${delay}s, transform 0.36s ease ${delay}s`,
              }}
            >
              <span
                className={`font-mono text-sm min-w-[30px] ${
                  active ? 'text-accent' : 'text-text-tertiary'
                }`}
              >
                0{i + 1}
              </span>
              <span
                className={`font-grotesk uppercase leading-none tracking-subheading ${
                  active ? 'text-text font-bold' : 'text-text-secondary font-medium'
                }`}
                style={{ fontSize: 'clamp(32px,7vw,60px)' }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}

        <div
          className="flex flex-wrap gap-6 mt-10 pt-6 border-t border-border-light font-mono text-xs tracking-mono"
          style={{
            opacity: isOpen ? 1 : 0,
            transition: `opacity 0.36s ease ${isOpen ? 0.2 : 0}s`,
          }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              tabIndex={isOpen ? 0 : -1}
              className="text-accent uppercase"
            >
              {link.label}
            </a>
          ))}
          <span className="text-text-tertiary uppercase">Santa Marta, Colombia</span>
        </div>
      </nav>
    </>
  );
}
