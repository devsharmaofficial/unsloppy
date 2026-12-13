'use client';
import Link from './native-link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, LogOut } from 'lucide-react';
import { Mark } from './ui-kit';
import { useAuth } from './auth-context';
import './footer.css';

const links = [{ href: '/explore', label: 'Creator directory' }, { href: '/how-it-works', label: 'How it works' }];
const focusedRoutes = ['/join', '/sign-in', '/sign-up'];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { member, loading, logout } = useAuth();
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle')?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  if (focusedRoutes.includes(path)) return null;
  const destination = member?.role === 'creator' ? '/creator' : '/workspace';
  return <header className="site-header">
    <div className="header-inner">
      <Link href="/" className="wordmark" aria-label="Unsloppy home"><Mark />unsloppy</Link>
      <nav className="desktop-nav" aria-label="Main">{links.map(link => <Link key={link.href} href={link.href} aria-current={path === link.href ? 'page' : undefined}>{link.label}</Link>)}</nav>
      <div className="header-actions">
        {!loading && (member ? <details className="account-menu desktop-only"><summary>My account</summary><div><Link href={destination}>Workspace</Link><Link href="/saved">Saved creatives</Link><button type="button" onClick={() => logout()}><LogOut size={16} /> Sign out</button></div></details> : <Link href="/sign-in" className="header-signin desktop-only">Sign in</Link>)}
        <Link href={member ? '/start' : '/join'} className="button primary header-cta">{member ? 'Start a task' : 'Join the waitlist'}</Link>
        <button id="menu-toggle" type="button" className="icon-button menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile" onClick={() => setOpen(false)}>
      {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
      <Link href="/help">Help</Link>
      <Link href={member ? destination : '/sign-in'}>{member ? 'Workspace' : 'Sign in'}</Link>
      {member && <><Link href="/saved">Saved creatives</Link><button type="button" onClick={() => logout()}><LogOut size={16} /> Sign out</button></>}
    </nav>}
  </header>;
}

export function Footer() {
  const path = usePathname();
  if (focusedRoutes.includes(path)) return null;
  return <footer className="site-footer">
    <div className="container footer-top">
      <div className="footer-intro"><Link className="wordmark" href="/"><Mark />unsloppy</Link><p>Small creative tasks.<br />People with a point of view.</p></div>
      <nav className="footer-link-columns" aria-label="Footer">
        <div><h3>Unsloppy</h3><Link href="/explore">Creator directory</Link><Link href="/how-it-works">How it works</Link><Link href="/join">Creator waitlist</Link></div>
        <div><h3>Support</h3><Link href="/help">Help & questions</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
      </nav>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Unsloppy</span><span><a href="#main">Back to top ↑</a></span></div>
  </footer>;
}
