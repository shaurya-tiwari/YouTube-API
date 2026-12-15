import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { FiShuffle, FiAlertCircle, FiX, FiArrowUp } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi2';
import Navbar from './components/Navbar';
import PinterestGrid from './components/PinterestGrid';
import VideoGrid from './components/VideoGrid';
import VideoPlayerModal from './components/VideoPlayerModal';
import { DISCOVERY_TOPICS, filterShowcaseVideos } from './data/demoVideos';

const SAVED_STORAGE_KEY = 'minitube_saved_videos';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  const [videoData, setVideoData] = useState([]);
  const [viewMode, setViewMode] = useState('pinterest');
  const [search, setSearch] = useState('');
  const [activeTopic, setActiveTopic] = useState('trending');
  const [activeLabel, setActiveLabel] = useState('Trending');
  const [isLoading, setIsLoading] = useState(true);
  const [statusNotice, setStatusNotice] = useState(null);
  const [noticeDismissed, setNoticeDismissed] = useState(false);

  const [savedVideos, setSavedVideos] = useState(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [showingSaved, setShowingSaved] = useState(false);

  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const requestCounterRef = useRef(0);

  const savedIds = useMemo(
    () => new Set(savedVideos.map((v) => v.videoId)),
    [savedVideos]
  );

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedVideos));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedVideos]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const fetchVideos = useCallback(async (query, label) => {
    const requestId = ++requestCounterRef.current;
    setIsLoading(true);
    setShowingSaved(false);
    if (label) setActiveLabel(label);

    const apiKey = import.meta.env.VITE_API_KEY?.trim();

    if (!apiKey) {
      setTimeout(() => {
        if (requestId !== requestCounterRef.current) return;
        setVideoData(filterShowcaseVideos(query));
        setStatusNotice({
          type: 'preview',
          text: 'Preview Mode active — showing curated videos. Add VITE_API_KEY in .env for live YouTube Data API v3 search.',
        });
        setIsLoading(false);
      }, 280);
      return;
    }

    const encodedQuery = encodeURIComponent(query);
    const apiUrl = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&q=${encodedQuery}&part=snippet&type=video&maxResults=12&videoDuration=medium`;

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (requestId !== requestCounterRef.current) return;

      if (!response.ok || data?.error) {
        const reason = data?.error?.message || `HTTP ${response.status}`;
        setVideoData(filterShowcaseVideos(query));
        setStatusNotice({
          type: 'warning',
          text: `YouTube API unavailable (${reason}). Showing curated showcase feed instead.`,
        });
        return;
      }

      if (data?.items?.length) {
        const mapped = data.items
          .filter((item) => item?.id?.videoId)
          .map((item) => ({
            videoId: item.id.videoId,
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
            thumbnail:
              item.snippet.thumbnails?.medium?.url ||
              item.snippet.thumbnails?.high?.url ||
              '',
            publishedAt: item.snippet.publishedAt,
            description: item.snippet.description,
          }));
        setVideoData(mapped);
        setStatusNotice(null);
      } else {
        setVideoData([]);
        setStatusNotice(null);
      }
    } catch {
      if (requestId !== requestCounterRef.current) return;
      setVideoData(filterShowcaseVideos(query));
      setStatusNotice({
        type: 'warning',
        text: 'Could not reach YouTube API. Showing curated showcase videos.',
      });
    } finally {
      if (requestId === requestCounterRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const initialTopic = DISCOVERY_TOPICS[0];
    fetchVideos(initialTopic.query, initialTopic.label);
  }, [fetchVideos]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = search.trim();
    if (!trimmed) return;
    setActiveTopic('');
    setNoticeDismissed(false);
    fetchVideos(trimmed, `Search: "${trimmed}"`);
  };

  const handleTopicSelect = (topic) => {
    setActiveTopic(topic.id);
    setSearch('');
    setNoticeDismissed(false);
    fetchVideos(topic.query, topic.label);
  };

  const handleSurpriseMe = () => {
    const candidates = DISCOVERY_TOPICS.filter((t) => t.id !== activeTopic);
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    handleTopicSelect(picked);
  };

  const handleClearSearch = () => {
    setSearch('');
    const fallbackTopic = DISCOVERY_TOPICS[0];
    setActiveTopic(fallbackTopic.id);
    fetchVideos(fallbackTopic.query, fallbackTopic.label);
  };

  const handleToggleSave = (video) => {
    setSavedVideos((prev) => {
      const exists = prev.some((item) => item.videoId === video.videoId);
      if (exists) {
        return prev.filter((item) => item.videoId !== video.videoId);
      }
      return [video, ...prev];
    });
  };

  const displayedVideos = showingSaved ? savedVideos : videoData;

  const currentVideoIndex = useMemo(() => {
    if (!selectedVideo) return -1;
    return displayedVideos.findIndex((v) => v.videoId === selectedVideo.videoId);
  }, [displayedVideos, selectedVideo]);

  const openVideo = (video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  const closeVideo = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
  };

  const handlePrevVideo = () => {
    if (currentVideoIndex > 0) {
      setSelectedVideo(displayedVideos[currentVideoIndex - 1]);
    }
  };

  const handleNextVideo = () => {
    if (currentVideoIndex >= 0 && currentVideoIndex < displayedVideos.length - 1) {
      setSelectedVideo(displayedVideos[currentVideoIndex + 1]);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-slate-900 dark:text-slate-100 bg-[#eef3ff] dark:bg-[#060914] transition-colors duration-500">
      {/* Ambient Aurora Mesh Canvas for True Glass Refraction */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 ambient-grid opacity-70" />
        <div className="absolute -top-28 -left-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full bg-pink-500/25 dark:bg-[#f7026d]/25 blur-[110px] animate-float-slow" />
        <div className="absolute top-1/4 -right-28 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full bg-violet-500/25 dark:bg-violet-600/25 blur-[115px] animate-float-reverse" />
        <div className="absolute -bottom-32 left-1/3 w-[400px] h-[400px] sm:w-[540px] sm:h-[540px] rounded-full bg-cyan-400/25 dark:bg-cyan-500/20 blur-[120px] animate-float-slow" />
      </div>

      {/* Floating Glass Navbar */}
      <Navbar
        search={search}
        onSearchChange={setSearch}
        onSearchSubmit={handleSearchSubmit}
        onClearSearch={handleClearSearch}
        onLogoClick={() => handleTopicSelect(DISCOVERY_TOPICS[0])}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        savedCount={savedVideos.length}
        showingSaved={showingSaved}
        onToggleShowSaved={() => setShowingSaved((prev) => !prev)}
      />

      {/* Main Content Container */}
      <main className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-5 pb-16">
        {/* Glass Discovery Bar */}
        <section className="glass-panel rounded-[24px] p-3.5 sm:p-4 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
            {/* Title + Count */}
            <div className="flex items-center justify-between sm:justify-start gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#f7026d]/20 to-violet-500/20 border border-pink-500/30 flex items-center justify-center text-pink-600 dark:text-pink-300">
                  <HiOutlineSparkles className="w-4 h-4" />
                </span>
                <div>
                  <h1 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-tight">
                    {showingSaved ? 'Saved Watchlist' : activeLabel}
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isLoading
                      ? 'Fetching fresh glass cards...'
                      : `${displayedVideos.length} ${displayedVideos.length === 1 ? 'video' : 'videos'} ready to watch`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSurpriseMe}
                className="lg:hidden glass-pill px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
              >
                <FiShuffle className="w-3.5 h-3.5 text-pink-500" />
                <span>Surprise</span>
              </button>
            </div>

            {/* Horizontal Scrollable Glass Topic Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {DISCOVERY_TOPICS.map((topic) => {
                const isActive = !showingSaved && activeTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleTopicSelect(topic)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 border ${
                      isActive
                        ? 'bg-gradient-to-r from-[#f7026d] to-violet-600 text-white border-white/25 shadow-md shadow-pink-500/30'
                        : 'glass-pill text-slate-700 dark:text-slate-200 hover:-translate-y-0.5'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleSurpriseMe}
                className="hidden lg:inline-flex shrink-0 glass-pill px-3.5 py-1.5 rounded-full text-[13px] font-semibold text-slate-700 dark:text-slate-200 items-center gap-1.5 hover:-translate-y-0.5"
                title="Load a random topic"
              >
                <FiShuffle className="w-3.5 h-3.5 text-pink-500" />
                <span>Surprise Me</span>
              </button>
            </div>
          </div>
        </section>

        {/* Dismissible API / Preview Status Banner */}
        {statusNotice && !noticeDismissed && !showingSaved && (
          <div className="glass-panel rounded-2xl px-4 py-2.5 mb-6 flex items-center justify-between gap-3 border-pink-400/30 dark:border-pink-400/20">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              <FiAlertCircle className="w-4 h-4 text-pink-500 shrink-0" />
              <span>{statusNotice.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setNoticeDismissed(true)}
              aria-label="Dismiss notice"
              className="p-1 rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 transition-colors shrink-0"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Active Video Feed */}
        {viewMode === 'pinterest' ? (
          <PinterestGrid
            videoData={displayedVideos}
            isLoading={isLoading && !showingSaved}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectVideo={openVideo}
            emptyMessage={
              showingSaved
                ? 'No saved videos yet — tap the bookmark icon on any card!'
                : 'No videos found for this search'
            }
          />
        ) : (
          <VideoGrid
            videoData={displayedVideos}
            isLoading={isLoading && !showingSaved}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectVideo={openVideo}
            emptyMessage={
              showingSaved
                ? 'No saved videos yet — tap the bookmark icon on any card!'
                : 'No videos found for this search'
            }
          />
        )}
      </main>

      {/* Subtle Glass Footer */}
      <footer className="max-w-[1440px] mx-auto px-3 sm:px-6 pb-8">
        <div className="glass-panel rounded-2xl px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <span>
            Mini YouTube • Glassmorphism Masonry &amp; Grid Player
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="glass-pill px-3 py-1.5 rounded-xl font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 hover:-translate-y-0.5"
          >
            <FiArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </footer>

      {/* Cinema Glass Video Modal */}
      <VideoPlayerModal
        video={selectedVideo}
        isOpen={isModalOpen}
        onClose={closeVideo}
        isSaved={selectedVideo ? savedIds.has(selectedVideo.videoId) : false}
        onToggleSave={handleToggleSave}
        onPrev={handlePrevVideo}
        onNext={handleNextVideo}
        hasPrev={currentVideoIndex > 0}
        hasNext={
          currentVideoIndex >= 0 &&
          currentVideoIndex < displayedVideos.length - 1
        }
      />
    </div>
  );
}
