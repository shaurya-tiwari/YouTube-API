const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};

export function decodeHtmlEntities(text = '') {
  if (!text) return '';
  return String(text)
    .replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, entity) => {
      if (entity.startsWith('#x') || entity.startsWith('#X')) {
        const code = parseInt(entity.slice(2), 16);
        return Number.isFinite(code) ? String.fromCodePoint(code) : match;
      }
      if (entity.startsWith('#')) {
        const code = parseInt(entity.slice(1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : match;
      }
      return NAMED_ENTITIES[entity] ?? match;
    });
}

export function formatRelativeDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';

  const diffSeconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  const units = [
    { label: 'y', seconds: 31536000 },
    { label: 'mo', seconds: 2592000 },
    { label: 'w', seconds: 604800 },
    { label: 'd', seconds: 86400 },
    { label: 'h', seconds: 3600 },
    { label: 'm', seconds: 60 },
  ];

  for (const unit of units) {
    const count = Math.floor(diffSeconds / unit.seconds);
    if (count >= 1) {
      return `${count}${unit.label} ago`;
    }
  }
  return 'Just now';
}

export function getChannelInitials(channel = '') {
  const cleaned = channel.trim();
  if (!cleaned) return 'YT';
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

const AVATAR_GRADIENTS = [
  'from-pink-500 to-rose-500',
  'from-violet-500 to-purple-600',
  'from-cyan-500 to-blue-600',
  'from-emerald-400 to-teal-600',
  'from-amber-400 to-orange-600',
  'from-fuchsia-500 to-indigo-600',
];

export function hashString(str = '') {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getChannelGradient(channel = '') {
  const index = hashString(channel) % AVATAR_GRADIENTS.length;
  return AVATAR_GRADIENTS[index];
}

// Deterministic varied thumbnail height for editorial masonry cadence
const MASONRY_HEIGHT_BANDS = [190, 245, 295, 220, 275, 325];

export function getMasonryMediaHeight(video, index = 0) {
  if (video?.isPortrait) {
    const portraitSeed = hashString(video.videoId || String(index)) % 3;
    return 330 + portraitSeed * 45;
  }
  const seed = hashString(video?.videoId || String(index)) + index;
  return MASONRY_HEIGHT_BANDS[seed % MASONRY_HEIGHT_BANDS.length];
}
