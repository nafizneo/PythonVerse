import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const MAIN_NAV = [
  { label: 'Learn', to: '/learn' },
  { label: 'Practice', to: '/practice' },
  { label: 'Explore', to: '/explore' },
  { label: 'Documentation', to: '/docs' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resources', to: '/roadmaps' },
];

export function Navbar() {
  const { theme, toggleTheme, setSearchOpen, user } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFAFB]/92 dark:bg-[#08090C]/92 backdrop-blur-md">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-[17px] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7] whitespace-nowrap shrink-0 flex items-center gap-2.5 rounded"
        >
          <span
            aria-hidden="true"
            className="relative inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#2563EB] text-white font-mono text-[11px] font-bold shadow-xs"
          >
            <span>Py</span>
            <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-xs bg-[#FACC15] border border-[#FAFAFB] dark:border-[#08090C]" />
          </span>
          <span>PythonVerse</span>
        </Link>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {MAIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative text-[13.5px] font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 border-b-2 ${
                  isActive
                    ? 'text-[#0B1120] dark:text-[#F4F5F7] border-[#2563EB] dark:border-[#FACC15]'
                    : 'text-[#475569] dark:text-[#A1A8B8] border-transparent hover:text-[#0B1120] dark:hover:text-[#F4F5F7] hover:border-[#CBD3DF] dark:hover:border-[#2E3648]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Utilities & Account */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Open global search"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] hover:border-[#CBD3DF] dark:hover:border-[#2E3648] transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline font-mono text-[10px] text-[#64748B] dark:text-[#737B8C] pl-1">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] hover:border-[#CBD3DF] dark:hover:border-[#2E3648] transition-colors shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FACC15]" />
            ) : (
              <Moon className="w-4 h-4 text-[#2563EB]" />
            )}
          </button>

          <Link
            to="/dashboard"
            aria-label={`Account dashboard for ${user.name}`}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md bg-[#0B1120] dark:bg-[#F4F5F7] text-white dark:text-[#08090C] text-xs font-semibold hover:bg-[#1E293B] dark:hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            <User className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] px-4 sm:px-6 py-4 shadow-lg">
          <nav aria-label="Mobile and tablet navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {MAIN_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] dark:bg-[#161D2F] text-[#2563EB] dark:text-[#FACC15]'
                      : 'text-[#334155] dark:text-[#D4D8E1] hover:bg-[#F3F5F8] dark:hover:bg-[#161922]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-[#E3E7EE] dark:border-[#1F2430] flex items-center gap-2.5">
            <Link
              to="/playground"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-3.5 py-2.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] transition-colors whitespace-nowrap"
            >
              Open Playground
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-3.5 py-2.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
