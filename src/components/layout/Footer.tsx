import Link from 'next/link';
import { socialLinks } from '@/data/socialLinks';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-light px-gutter py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs font-mono text-text-tertiary">
          © {currentYear} Ayen Medina Camargo
        </p>

        <ul className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-xs font-mono text-text-secondary hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}