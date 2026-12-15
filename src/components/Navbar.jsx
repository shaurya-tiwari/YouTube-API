import { useEffect, useRef } from 'react';
import { FiSearch, FiX, FiBookmark } from 'react-icons/fi';
import { BsBookmarkFill } from 'react-icons/bs';
import { RiLayoutMasonryLine, RiLayoutGridLine } from 'react-icons/ri';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2';

export default function Navbar({
  search,
  onSearchChange,
  onSearchSubmit,
  onClearSearch,
  onLogoClick,
  viewMode,
  onViewModeChange,
  darkMode,
  onToggleDarkMode,
  savedCount,
  showingSaved,
  onToggleShowSaved,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleSlashFocus = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleSlashFocus);
    return () => window.removeEventListener('keydown', handleSlashFocus);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4">
      <div className="glass-panel max-w-[1440px] mx-auto rounded-[22px] sm:rounded-[28px] px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-3 md:gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={onLogoClick}
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#f7026d] via-rose-500 to-violet-600 p-[1px] shadow-lg shadow-pink-500/25 group-hover:shadow-pink-500/45 transition-all duration-300 group-hover:scale-105">
              <div className="w-full h-full rounded-[11px] bg-gradient-to-br from-[#f7026d] to-violet-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white drop-shadow" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </div>
            </div>
            <div className="text-left">
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-slate-900 via-pink-600 to-violet-600 dark:from-white dark:via-pink-300 dark:to-cyan-300 bg-clip-text text-transparent">
                Mini YouTube
              </span>
              <span className="hidden xl:block text-[10px] font-medium tracking-widest uppercase text-slate-500 dark:text-slate-400 leading-none mt-0.5">
                Glass Explorer
              </span>
            </div>
          </button>

          {/* Search Bar (Full width row on mobile, centered on md+) */}
          <form
            onSubmit={onSearchSubmit}
            className="order-3 md:order-2 w-full md:flex-1 md:max-w-xl"
          >
            <div className="relative flex items-center glass-pill rounded-2xl p-1 pl-3.5 focus-within:ring-2 focus-within:ring-pink-500/50 focus-within:border-pink-400/60 transition-all">
              <FiSearch className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 mr-2.5" />
              <input
                ref={inputRef}
                type="search"
                name="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search videos, music, creators..."
                aria-label="Search YouTube videos"
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none py-1.5 pr-2"
              />

              {search ? (
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="Clear search"
                  className="p-1.5 mr-1 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-900/10 dark:hover:bg-white/10 transition-colors"
                >
                  <FiX className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd className="hidden lg:inline-flex items-center justify-center px-2 py-0.5 mr-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-900/5 dark:bg-white/[0.07] border border-slate-900/10 dark:border-white/10 rounded-md">
                  /
                </kbd>
              )}

              <button
                type="submit"
                className="shrink-0 px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#f7026d] to-violet-600 hover:from-pink-500 hover:to-violet-500 shadow-md shadow-pink-500/25 hover:shadow-pink-500/40 active:scale-95 transition-all"
              >
                Search
              </button>
            </div>
          </form>

          {/* Right Action Controls */}
          <div className="order-2 md:order-3 flex items-center gap-2 shrink-0">
            {/* Segmented View Mode Switcher */}
            <div
              className="glass-pill rounded-xl p-1 flex items-center gap-0.5"
              role="group"
              aria-label="Layout view mode"
            >
              <button
                type="button"
                onClick={() => onViewModeChange('pinterest')}
                title="Masonry View"
                aria-label="Masonry View"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'pinterest'
                    ? 'bg-gradient-to-r from-[#f7026d] to-violet-600 text-white shadow-sm shadow-pink-500/30'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <RiLayoutMasonryLine className="w-4 h-4" />
                <span className="hidden sm:inline">Masonry</span>
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                title="Grid View"
                aria-label="Grid View"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-[#f7026d] to-violet-600 text-white shadow-sm shadow-pink-500/30'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <RiLayoutGridLine className="w-4 h-4" />
                <span className="hidden sm:inline">Grid</span>
              </button>
            </div>

            {/* Saved Watchlist Button */}
            <button
              type="button"
              onClick={onToggleShowSaved}
              title="Saved Videos"
              aria-label="Toggle saved videos"
              className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                showingSaved
                  ? 'bg-pink-500/90 border-pink-300/60 text-white shadow-md shadow-pink-500/30'
                  : 'glass-pill text-slate-700 dark:text-slate-200'
              }`}
            >
              {showingSaved ? (
                <BsBookmarkFill className="w-3.5 h-3.5" />
              ) : (
                <FiBookmark className="w-4 h-4" />
              )}
              <span className="hidden lg:inline">Saved</span>
              {savedCount > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold leading-tight ${
                    showingSaved
                      ? 'bg-white/25 text-white'
                      : 'bg-pink-500/15 text-pink-600 dark:bg-pink-400/20 dark:text-pink-300'
                  }`}
                >
                  {savedCount}
                </span>
              )}
            </button>

            {/* Dark / Light Glass Toggle */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
              className="glass-pill w-9 h-9 rounded-xl flex items-center justify-center text-slate-700 dark:text-amber-300 hover:scale-105 active:scale-95 transition-all"
            >
              {darkMode ? (
                <HiOutlineSun className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              ) : (
                <HiOutlineMoon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-indigo-600" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
