'use client';
import Link from './native-link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Heart, FolderOpen, LogIn, LogOut, User } from 'lucide-react';
import { Mark } from './ui-kit';
import { useAuth } from './auth-context';
import './footer.css';

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { member, loading, logout } = useAuth();

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label="Unsloppy home">
          <Mark />
          unsloppy
        </Link>
        <nav className="desktop-nav" aria-label="Main">
          <Link href="/explore" aria-current={path === '/explore' ? 'page' : undefined}>
            Find your person
          </Link>
          <Link href="/how-it-works" aria-current={path === '/how-it-works' ? 'page' : undefined}>
            How it works
          </Link>
          <Link href="/join" aria-current={path === '/join' ? 'page' : undefined}>
            For creators
          </Link>
        </nav>
        <div className="header-actions">
          <Link className="icon-button desktop-only" href="/saved" aria-label="Saved creators">
            <Heart size={20} />
          </Link>

          {!loading && (
            <>
              {member ? (
                <div className="user-nav-item desktop-only">
                  <Link href="/workspace" className="workspace-link" title={member.email}>
                    {member.avatarUrl ? (
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        className="user-avatar-sm"
                        width={28}
                        height={28}
                        decoding="async"
                      />
                    ) : (
                      <User size={18} />
                    )}
                    <span>{member.name.split(' ')[0]}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="icon-button"
                    title="Sign out"
                    aria-label="Sign out"
                  >
                    <LogOut size={17} />
                  </button>
                </div>
              ) : (
                <a href="/sign-in" className="header-signin desktop-only">
                  <LogIn size={17} />
                  <span>Sign in</span>
                </a>
              )}
            </>
          )}

          <Link className="workspace-link desktop-only" href="/workspace">
            <FolderOpen size={18} />
            My space
          </Link>
          {member?.role === 'creator' && (
            <Link className="workspace-link desktop-only" href="/creator">
              Creator desk
            </Link>
          )}
          <Link href="/start" className="button primary header-cta">
            Start a task
          </Link>
          <button
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile">
          <Link href="/explore">Find your person</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/join">For creators</Link>
          <Link href="/saved">Saved creators</Link>
          <Link href="/workspace">My space</Link>
          {member ? (
            <button
              type="button"
              onClick={() => logout()}
              style={{
                textAlign: 'left',
                padding: '12px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <LogOut size={18} />
              Sign out ({member.name})
            </button>
          ) : (
            <a href="/sign-in" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LogIn size={18} />
              Sign in
            </a>
          )}
          <Link href="/start" className="button primary">
            Start a task
          </Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-intro">
          <Link className="wordmark" href="/">
            <Mark />
            unsloppy
          </Link>
          <p>An easier way to turn a rough idea into work that feels like you.</p>
        </div>
        <div className="footer-link-columns">
          <div><h3>Product</h3><Link href="/how-it-works">How it works</Link><Link href="/explore">Find your person</Link><Link href="/join">For creators</Link><Link href="/pricing">Pricing</Link></div>
          <div><h3>Company</h3><Link href="/about">About</Link><Link href="/help">Our promise</Link><Link href="/sign-in">Sign in</Link><Link href="/sign-up">Create account</Link></div>
          <div><h3>Resources</h3><Link href="/help">Help</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/help">Contact</Link></div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>Designed for less noise.</span>
        <span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>© {new Date().getFullYear()} Unsloppy</span>
      </div>
    </footer>
  );
}
