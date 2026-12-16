import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

/**
 * Minimal floating navigation bar that starts transparent over the hero
 * and morphs into a floating glass pill as the user scrolls.
 */
export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const drawer = drawerRef.current;
    if (drawer) {
      if (mobileOpen) {
        drawer.removeAttribute('inert');
      } else {
        drawer.setAttribute('inert', '');
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobileDrawer = () => {
    if (drawerRef.current && drawerRef.current.contains(document.activeElement)) {
      (document.activeElement as HTMLElement).blur();
      menuButtonRef.current?.focus();
    }
    setMobileOpen(false);
  };

  const handleLinkClick = (id: string) => {
    closeMobileDrawer();
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          isScrolled ? 'px-4 pt-3 sm:px-6 sm:pt-4' : 'px-4 pt-5 sm:px-8 sm:pt-6'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            isScrolled
              ? 'max-w-4xl rounded-full border border-white/10 bg-[#080a12]/78 px-4 py-2.5 shadow-[0_18px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:px-6'
              : 'max-w-7xl rounded-full border border-transparent bg-transparent px-2 py-2'
          }`}
        >
          {/* Brand identity */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="group flex items-center gap-2.5 rounded-full py-1 pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6] transition-transform duration-300 group-hover:scale-125" />
            </span>
            <span className="font-display text-sm font-bold tracking-[0.22em] text-white sm:text-base">
              {PERSONAL_INFO.brandName}
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 lg:px-4 ${
                      isActive ? 'text-white' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full border border-blue-400/30 bg-gradient-to-r from-blue-500/20 to-violet-500/20 shadow-[0_0_20px_-4px_rgba(59,130,246,0.45)] transition-all duration-300"
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop quick CTA + Mobile trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/90 transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 md:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" />
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (mobileOpen ? closeMobileDrawer() : setMobileOpen(true))}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-blue-400/40 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen navigation drawer */}
      <div
        ref={drawerRef}
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#05060a]/96 px-6 pt-28 pb-10 backdrop-blur-2xl transition-all duration-400 md:hidden ${
          mobileOpen
            ? 'pointer-events-auto visible opacity-100 translate-y-0'
            : 'pointer-events-none invisible opacity-0 -translate-y-4'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 right-0 h-72 w-72 rounded-full bg-blue-600/15 blur-[100px]"
        />
        <nav aria-label="Mobile Navigation" className="relative z-10">
          <p className="mb-6 font-mono-tech text-[11px] tracking-[0.22em] text-white/40 uppercase">
            Navigation
          </p>
          <ul className="space-y-3">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-blue-400/40 bg-blue-500/12 text-white'
                        : 'border-white/5 bg-white/[0.02] text-white/75 hover:border-white/15 hover:text-white'
                    }`}
                  >
                    <span className="font-display text-2xl font-semibold tracking-tight">
                      {item.label}
                    </span>
                    <span className="font-mono-tech text-xs text-blue-400/80">
                      0{idx + 1}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-10 border-t border-white/10 pt-5">
          <p className="font-mono-tech text-xs text-white/50">{PERSONAL_INFO.fullName}</p>
          <p className="mt-1 text-sm text-white/75">{PERSONAL_INFO.statusText}</p>
        </div>
      </div>
    </>
  );
}

