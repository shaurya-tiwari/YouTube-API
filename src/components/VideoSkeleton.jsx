const SKELETON_HEIGHTS = [210, 270, 230, 300, 240, 195, 285, 220];

export default function VideoSkeleton({ variant = 'grid', count = 8 }) {
  const items = Array.from({ length: count });

  if (variant === 'masonry') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((_, idx) => (
          <div
            key={idx}
            className="glass-card rounded-[24px] p-3 overflow-hidden"
          >
            <div
              className="relative w-full rounded-[18px] bg-slate-300/40 dark:bg-white/[0.07] overflow-hidden"
              style={{ height: `${SKELETON_HEIGHTS[idx % SKELETON_HEIGHTS.length]}px` }}
            >
              <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
            </div>
            <div className="pt-3 px-1 space-y-2.5">
              <div className="h-4 w-4/5 rounded-full bg-slate-300/50 dark:bg-white/10 animate-pulse" />
              <div className="h-4 w-3/5 rounded-full bg-slate-300/40 dark:bg-white/[0.07] animate-pulse" />
              <div className="flex items-center gap-2 pt-1">
                <div className="w-7 h-7 rounded-full bg-slate-300/50 dark:bg-white/10 animate-pulse" />
                <div className="h-3 w-28 rounded-full bg-slate-300/40 dark:bg-white/[0.07] animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
      {items.map((_, idx) => (
        <div
          key={idx}
          className="glass-card rounded-[24px] p-3 overflow-hidden"
        >
          <div className="relative w-full aspect-video rounded-[18px] bg-slate-300/40 dark:bg-white/[0.07] overflow-hidden">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
          </div>
          <div className="pt-3 px-1 space-y-2.5">
            <div className="h-4 w-4/5 rounded-full bg-slate-300/50 dark:bg-white/10 animate-pulse" />
            <div className="h-4 w-2/3 rounded-full bg-slate-300/40 dark:bg-white/[0.07] animate-pulse" />
            <div className="flex items-center gap-2 pt-1">
              <div className="w-7 h-7 rounded-full bg-slate-300/50 dark:bg-white/10 animate-pulse" />
              <div className="h-3 w-24 rounded-full bg-slate-300/40 dark:bg-white/[0.07] animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
