import { useEffect, useState } from 'react';
import {
  FiX,
  FiExternalLink,
  FiBookmark,
  FiShare2,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
} from 'react-icons/fi';
import { BsBookmarkFill } from 'react-icons/bs';
import {
  decodeHtmlEntities,
  formatRelativeDate,
  getChannelGradient,
  getChannelInitials,
} from '../utils/videoHelpers';

export default function VideoPlayerModal({
  video,
  isOpen,
  onClose,
  isSaved = false,
  onToggleSave,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [video?.videoId]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onPrev?.();
      } else if (e.key === 'ArrowRight' && hasNext) {
        onNext?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!isOpen || !video) return null;

  const decodedTitle = decodeHtmlEntities(video.title);
  const decodedChannel = decodeHtmlEntities(video.channel);
  const decodedDescription = decodeHtmlEntities(video.description || '');
  const relativeDate = formatRelativeDate(video.publishedAt);
  const initials = getChannelInitials(decodedChannel);
  const avatarGradient = getChannelGradient(decodedChannel);
  const youtubeUrl = `https://www.youtube.com/watch?v=${video.videoId}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(youtubeUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-xl"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={decodedTitle}
    >
      {/* Ambient Modal Glow */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden">
        <div className="w-[540px] h-[340px] rounded-full bg-gradient-to-tr from-[#f7026d]/25 via-violet-600/20 to-cyan-500/20 blur-3xl" />
      </div>

      {/* Modal Shell */}
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[28px] border border-white/25 bg-slate-900/75 backdrop-blur-2xl shadow-[0_30px_90px_-15px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.25)] animate-modal-pop p-3 sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-3 pb-3 px-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label="Previous video"
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none border border-white/15 text-white text-xs font-medium flex items-center gap-1 transition-all"
            >
              <FiChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              aria-label="Next video"
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none border border-white/15 text-white text-xs font-medium flex items-center gap-1 transition-all"
            >
              <span className="hidden sm:inline">Next</span>
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
              ESC to close
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close player"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-rose-500/80 border border-white/20 flex items-center justify-center text-white transition-all hover:scale-105"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embedded Video Bezel */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
          <iframe
            key={video.videoId}
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={decodedTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Glass Info Footer */}
        <div className="mt-4 rounded-2xl bg-white/[0.06] border border-white/10 p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="space-y-2.5 min-w-0 flex-1">
              <h2 className="font-display font-bold text-lg sm:text-2xl text-white leading-snug">
                {decodedTitle}
              </h2>

              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full py-1 pl-1 pr-3">
                  <div
                    className={`w-6 h-6 rounded-full bg-gradient-to-br ${avatarGradient} flex items-center justify-center text-[10px] font-bold text-white`}
                  >
                    {initials}
                  </div>
                  <span className="font-medium text-white/90 text-xs sm:text-sm">
                    {decodedChannel}
                  </span>
                </div>

                {relativeDate && (
                  <span className="inline-flex items-center gap-1 text-xs text-slate-300 bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
                    <FiClock className="w-3 h-3 text-pink-400" />
                    {relativeDate}
                  </span>
                )}
              </div>

              {decodedDescription && (
                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed line-clamp-2 pt-1">
                  {decodedDescription}
                </p>
              )}
            </div>

            {/* Action Pills */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleSave?.(video)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                  isSaved
                    ? 'bg-pink-500/90 border-pink-300/50 text-white shadow-lg shadow-pink-500/25'
                    : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                }`}
              >
                {isSaved ? (
                  <>
                    <BsBookmarkFill className="w-3.5 h-3.5" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <FiBookmark className="w-4 h-4" />
                    <span>Save</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center gap-2 transition-all"
              >
                {copied ? (
                  <>
                    <FiCheck className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <FiShare2 className="w-4 h-4" />
                    <span>Share</span>
                  </>
                )}
              </button>

              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#f7026d] to-violet-600 hover:from-pink-500 hover:to-violet-500 shadow-lg shadow-pink-500/30 flex items-center gap-2 transition-all"
              >
                <span>Watch on YouTube</span>
                <FiExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
