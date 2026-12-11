import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildGlobalSearchIndex } from '../data/ecosystem';
import { searchCatalog } from '../utils/pythonEngine';
import { SearchableItem } from '../types/pythonverse';

const CATEGORIES: ('All' | SearchableItem['category'])[] = [
  'All',
  'Course',
  'Lesson',
  'Documentation',
  'Scientific',
  'Challenge',
  'Project',
  'Glossary',
  'Resource',
];

export function GlobalSearchModal() {
  const { isSearchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | SearchableItem['category']>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const index = useMemo(() => buildGlobalSearchIndex(), []);

  const results = useMemo(() => {
    const filteredByCat =
      category === 'All' ? index : index.filter((item) => item.category === category);
    return searchCatalog(filteredByCat, query).slice(0, 14);
  }, [index, category, query]);

  useEffect(() => {
    if (isSearchOpen) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
      setCategory('All');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const openRoute = (route: string) => {
    setSearchOpen(false);
    navigate(route);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setSearchOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      openRoute(results[activeIndex].route);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global PythonVerse search"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/60 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div
        onKeyDown={handleKeyDown}
        className="w-full max-w-2xl rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E3E7EE] dark:border-[#1F2430]">
          <Search className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search courses, lessons, docs, NumPy, challenges, projects..."
            aria-label="Search PythonVerse"
            className="flex-1 bg-transparent text-sm text-[#0B1120] dark:text-[#F4F5F7] placeholder-[#64748B] dark:placeholder-[#737B8C] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#0B1120] dark:text-[#A1A8B8] dark:hover:text-[#F4F5F7] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1 px-3 py-2 border-b border-[#E3E7EE] dark:border-[#1F2430] overflow-x-auto bg-[#F3F5F8] dark:bg-[#0B0D13]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setActiveIndex(0);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                category === cat
                  ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
                  : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="max-h-[52vh] overflow-y-auto divide-y divide-[#E3E7EE] dark:divide-[#1B202C]">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-[#64748B] dark:text-[#A1A8B8]">
              No matching topics found for "{query}". Try searching "numpy", "bytecode", "fastapi", or "loops".
            </div>
          ) : (
            results.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openRoute(item.route)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] dark:bg-[#161D2F]'
                      : 'hover:bg-[#F3F5F8] dark:hover:bg-[#151822]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#0B1120] dark:text-[#F4F5F7] truncate">
                      <span>{item.title}</span>
                      <span aria-hidden="true" className="text-[#94A3B8] dark:text-[#525A6C]">·</span>
                      <span className="text-xs font-normal text-[#2563EB] dark:text-[#FACC15]">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] dark:text-[#A1A8B8] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#94A3B8] dark:text-[#737B8C] shrink-0" />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#E3E7EE] dark:border-[#1F2430] bg-[#F3F5F8] dark:bg-[#0B0D13] flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#737B8C]">
          <span>Use Up/Down arrows and Enter to navigate</span>
          <span className="font-mono">Esc to close</span>
        </div>
      </div>
    </div>
  );
}
