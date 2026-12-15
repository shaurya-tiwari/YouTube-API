import { useState } from 'react';
import { FiBookmark, FiPlay, FiClock } from 'react-icons/fi';
import { BsBookmarkFill } from 'react-icons/bs';
import {
  decodeHtmlEntities,
  formatRelativeDate,
  getChannelGradient,
  getChannelInitials,
} from '../utils/videoHelpers';

export default function VideoCard({
  video,
  variant = 'grid',
  mediaHeight,
  isSaved = false,
  onToggleSave,
  onSelect,
  index = 0,
}) {
  const [imgError, setImgError] = useState(false);

  const decodedTitle = decodeHtmlEntities(video.title);
  const decodedChannel = decodeHtmlEntities(video.channel);
  const relativeDate = formatRelativeDate(video.publishedAt);
  const initials = getChannelInitials(decodedChannel);
  const avatarGradient = getChannelGradient(decodedChannel);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(video);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(video)}
      onKeyDown={handleKeyDown}
      style={{ animationDelay: `${Math.min(index * 45, 360)}ms` }}
      className="group glass-card glass-sheen rounded-[24px] p-2.5 sm:p-3 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/70 animate-fade-in-up"
    >
      {/* Inner Frosted Media Frame */}
      <div
        className="relative w-full overflow-hidden rounded-[18px] bg-slate-200/70 dark:bg-slate-900/60 border border-white/50 dark:border-white/10"
        style={
          variant === 'masonry' && mediaHeight
            ? { height: `${mediaHeight}px` }
            : { aspectRatio: '16 / 9' }
        }
      >
        {!imgError && video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={decodedTitle}
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
              video.isPortrait ? 'object-top' : 'object-center'
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-pink-500/25 via-violet-500/20 to-cyan-500/25 p-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mb-2">
              <FiPlay className="w-5 h-5 text-white translate-x-0.5" />
            </div>
            <span className="text-xs font-medium text-slate-700 dark:text-white/80 line-clamp-2">
              {decodedTitle}
            </span>
          </div>
        )}

        {/* Ambient Bottom Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/5 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none" />

        {/* Top Floating Glass Controls */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10">
          {video.duration ? (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide backdrop-blur-md border shadow-sm flex items-center gap-1 ${
                video.duration === 'LIVE'
                  ? 'bg-rose-500/85 border-rose-300/40 text-white'
                  : 'bg-slate-950/55 border-white/20 text-white/95'
              }`}
            >
              {video.duration === 'LIVE' && (
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
              {video.duration}
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md bg-slate-950/45 border border-white/20 text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {video.isPortrait ? 'Portrait' : 'HD Video'}
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave?.(video);
            }}
            aria-label={isSaved ? 'Remove from saved videos' : 'Save video'}
            title={isSaved ? 'Saved' : 'Save video'}
            className={`w-8 h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-200 hover:scale-110 ${
              isSaved
                ? 'bg-pink-500/90 border-pink-300/60 text-white shadow-lg shadow-pink-500/35'
                : 'bg-slate-950/45 border-white/25 text-white/90 hover:bg-slate-950/75 opacity-90 sm:opacity-0 sm:group-hover:opacity-100'
            }`}
          >
            {isSaved ? (
              <BsBookmarkFill className="w-3.5 h-3.5" />
            ) : (
              <FiBookmark className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Center Glass Play Orb */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-14 h-14 rounded-full backdrop-blur-xl bg-white/25 border border-white/50 shadow-[0_8px_32px_rgba(247,2,109,0.4)] flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f7026d] to-violet-600 flex items-center justify-center shadow-inner">
              <FiPlay className="w-4 h-4 text-white fill-white translate-x-0.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Frosted Glass Info Dock */}
      <div className="pt-3 px-1 pb-0.5 flex flex-col gap-2.5">
        <h3 className="font-display font-semibold text-[15px] leading-snug text-slate-900 dark:text-white/95 line-clamp-2 group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">
          {decodedTitle}
        </h3>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900/5 dark:border-white/[0.08]">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={`w-7 h-7 shrink-0 rounded-full bg-gradient-to-br ${avatarGradient} p-[1.5px] shadow-sm`}
            >
              <div className="w-full h-full rounded-full bg-white/90 dark:bg-slate-900/90 flex items-center justify-center text-[10px] font-bold text-slate-800 dark:text-white">
                {initials}
              </div>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300/90 truncate">
              {decodedChannel}
            </span>
          </div>

          {relativeDate && (
            <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 bg-slate-900/5 dark:bg-white/[0.06] px-2 py-0.5 rounded-full">
              <FiClock className="w-2.5 h-2.5 opacity-75" />
              {relativeDate}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
