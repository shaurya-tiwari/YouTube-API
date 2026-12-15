import VideoCard from './VideoCard';
import VideoSkeleton from './VideoSkeleton';

export default function VideoGrid({
  videoData = [],
  isLoading = false,
  savedIds = new Set(),
  onToggleSave,
  onSelectVideo,
  emptyMessage = 'No videos to display',
}) {
  if (isLoading) {
    return <VideoSkeleton variant="grid" count={8} />;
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {videoData.map((video, index) => (
        <VideoCard
          key={video.videoId}
          video={video}
          variant="grid"
          index={index}
          isSaved={savedIds.has(video.videoId)}
          onToggleSave={onToggleSave}
          onSelect={onSelectVideo}
        />
      ))}
    </div>
  );
}
