import { useState, useEffect, useMemo } from 'react';
import VideoCard from './VideoCard';
import VideoSkeleton from './VideoSkeleton';
import { getMasonryMediaHeight } from '../utils/videoHelpers';

export default function PinterestGrid({
  videoData = [],
  isLoading = false,
  savedIds = new Set(),
  onToggleSave,
  onSelectVideo,
  emptyMessage = 'No videos to display',
}) {
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setColumns(1);
      } else if (width < 1024) {
        setColumns(2);
      } else if (width < 1280) {
        setColumns(3);
      } else {
        setColumns(4);
      }
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  const columnBuckets = useMemo(() => {
    if (!videoData || videoData.length === 0) return [];

    const heights = new Array(columns).fill(0);
    const buckets = Array.from({ length: columns }, () => []);

    videoData.forEach((video, index) => {
      const mediaHeight = getMasonryMediaHeight(video, index);
      const shortestIndex = heights.indexOf(Math.min(...heights));
      buckets[shortestIndex].push({ video, mediaHeight, originalIndex: index });
      // Account for media height + glass footer (~108px) + gap (20px)
      heights[shortestIndex] += mediaHeight + 128;
    });

    return buckets;
  }, [videoData, columns]);

  if (isLoading) {
    return <VideoSkeleton variant="masonry" count={8} />;
  }

  if (!videoData || videoData.length === 0) {
    return (
      <div className="glass-panel rounded-3xl p-10 text-center max-w-md mx-auto my-12">
        <p className="text-slate-700 dark:text-slate-200 font-display font-semibold text-lg mb-1">
          {emptyMessage}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Try searching another keyword or selecting a discovery tag above.
        </p>
      </div>
    );
  }

  return (
    <div className="flex gap-5 items-start">
      {columnBuckets.map((column, colIdx) => (
        <div key={colIdx} className="flex-1 min-w-0 flex flex-col gap-5">
          {column.map(({ video, mediaHeight, originalIndex }) => (
            <VideoCard
              key={video.videoId}
              video={video}
              variant="masonry"
              mediaHeight={mediaHeight}
              index={originalIndex}
              isSaved={savedIds.has(video.videoId)}
              onToggleSave={onToggleSave}
              onSelect={onSelectVideo}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
