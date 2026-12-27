import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ArrowUp,
  Sparkles,
  Heart,
  Smile,
  Feather,
  Star,
  Sun,
  Grid,
  Layers,
  RotateCcw,
  Music,
} from 'lucide-react';

export const BIRTHDAY_CONFIG = {
  projectTitle: 'A Little World Made for You',
  recipientName: 'Emi',
  birthdayDate: '29 Dec',
  birthdaySubtitle:
    'A quiet collection of light, laughter, and the small unforgettable moments that make you, you.',
  heroPortrait: 'images/emi-63.webp',
  heroPortraitAlt: 'Featured birthday portrait of Emi',
  finalPortrait: 'images/emi-63.webp',
  finalPortraitAlt: 'Final closing portrait of Emi',
  audioSrc: '/audio/birthday-song.mp3',
  audioTitle: 'For Emi — Birthday Instrumental',
  totalPhotos: 88,
  heroFrameNumber: 63,
};

export interface PhotoItem {
  id: number;
  src: string;
  title: string;
  caption: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'tall';
}

export interface AppreciationCard {
  id: string;
  category: string;
  shortHint: string;
  annotation: string;
  message: string;
  icon: 'smile' | 'star' | 'feather' | 'heart' | 'sparkles';
}

export interface TimelineMemory {
  id: string;
  date: string;
  title: string;
  description: string;
  photoId: number;
  note: string;
}

const padTwo = (num: number): string => String(num).padStart(2, '0');

export const getPhotoPath = (id: number): string =>
  `images/emi-${padTwo(id)}.webp`;

export const ALL_PHOTOS: PhotoItem[] = Array.from(
  { length: BIRTHDAY_CONFIG.totalPhotos },
  (_, index) => {
    const id = index + 1;
    const aspectPattern: PhotoItem['aspect'][] = [
      'portrait',
      'tall',
      'portrait',
      'square',
    ];
    const poeticTitles = [
      'Quiet Radiance',
      'Winter Morning',
      'A Gentle Pause',
      'Soft Laughter',
      'Unspoken Grace',
      'Afternoon Light',
      'Timeless Frame',
      'Warmth & Stillness',
      'A Moment Kept',
      'Evening Glow',
      'Natural Elegance',
      'Pure Presence',
    ];
    const isHero = id === BIRTHDAY_CONFIG.heroFrameNumber;
    return {
      id,
      src: getPhotoPath(id),
      title: isHero
        ? 'The Favorite Frame'
        : poeticTitles[index % poeticTitles.length],
      caption: isHero
        ? 'The frame that holds everything—stillness, warmth, and the unmistakable light you carry.'
        : 'A quiet reminder of how effortlessly you brighten every room.',
      aspect: isHero ? 'portrait' : aspectPattern[index % aspectPattern.length],
    };
  }
);

const CURATED_COLLAGE_IDS = [63, 19, 27, 41, 52, 71, 79, 84, 88, 12, 34, 58];

export const APPRECIATION_CARDS: AppreciationCard[] = [
  {
    id: 'smile',
    category: 'Your Smile',
    shortHint: 'Tap to open this note',
    annotation: 'always lights the room',
    message:
      'There is something effortless and disarming about your smile. It arrives quietly and suddenly makes an entire room feel softer, warmer, and a little more honest.',
    icon: 'smile',
  },
  {
    id: 'personality',
    category: 'Your Personality',
    shortHint: 'Tap to open this note',
    annotation: 'rare & unforgettable',
    message:
      'You balance grace with wit in a way few people ever manage. You know how to be thoughtful without losing your spark, and strong without losing your gentleness.',
    icon: 'star',
  },
  {
    id: 'habits',
    category: 'Your Little Habits',
    shortHint: 'Tap to open this note',
    annotation: 'the small details matter',
    message:
      'It is often the smallest habits—the way you pause to notice details, your quiet focus, the little expressions you do not realize you make—that become the easiest memories to keep.',
    icon: 'feather',
  },
  {
    id: 'kindness',
    category: 'Your Kindness',
    shortHint: 'Tap to open this note',
    annotation: 'gentle by nature',
    message:
      'Your kindness never asks for applause. It shows up in patience, in listening carefully, and in making the people around you feel genuinely seen and appreciated.',
    icon: 'heart',
  },
  {
    id: 'special',
    category: 'Things That Make You Special',
    shortHint: 'Tap to open this note',
    annotation: 'one of a kind',
    message:
      'What makes you truly special cannot be summed up in a single photograph. It is the whole atmosphere you bring—warm, grounded, creative, and unmistakably your own.',
    icon: 'sparkles',
  },
];

export const TIMELINE_MEMORIES: TimelineMemory[] = [
  {
    id: 'm1',
    date: 'Chapter I',
    title: 'The Quiet Beginning',
    description:
      'Every meaningful story starts softly—with a moment that feels ordinary at first, until you look back and realize it changed the light of everything after it.',
    photoId: 19,
    note: 'where the memory begins',
  },
  {
    id: 'm2',
    date: 'Chapter II',
    title: 'Unscripted Laughter',
    description:
      'The conversations that ran past their time, the small jokes nobody else would understand, and the ease of simply being yourself in good company.',
    photoId: 27,
    note: 'still makes me smile',
  },
  {
    id: 'm3',
    date: 'Chapter III',
    title: 'Winter Afternoons',
    description:
      'Soft light, unhurried steps, and frames that needed no editing—proof that the best photographs always happen when someone is genuinely at peace.',
    photoId: 52,
    note: 'kept forever',
  },
  {
    id: 'm4',
    date: 'Chapter IV',
    title: 'The Favorite Portrait',
    description:
      'Out of eighty-eight frames, this one stayed at the very center. Calm, luminous, and timeless—exactly how this little world wanted to remember you.',
    photoId: 63,
    note: 'the favorite portrait',
  },
  {
    id: 'm5',
    date: '29 Dec',
    title: 'Today & Everything Ahead',
    description:
      'A new year of your story opens today. May it bring gentle mornings, bold dreams, deep peace, and memories even brighter than the ones behind you.',
    photoId: 84,
    note: 'happy birthday, Emi',
  },
];

export const SECRET_LETTER = {
  salutation: 'Dear Emi,',
  date: 'December 29',
  paragraphs: [
    'I do not think I have ever been very good at expressing what I feel. So, consider this a small attempt to put some of those thoughts into words.',
    'I first noticed you in Class 2, when we bumped into each other and somehow ended up arguing. I did not know what that argument was about, but I remember the person. I liked that you did what you believed was right, without making a different rule for boys and girls. I admired that long before we properly knew each other.',
    'Years later, when we began talking in Class 10, I sometimes stepped back whenever you were in a relationship. I thought about how I would feel in that place, and I wanted to respect that boundary. Maybe that is one reason our friendship never became as close as it could have. Still, whatever bond we did build means a lot to me.',
    'College days are especially close to my heart. You were someone I could speak to openly. I never felt I had to pretend around you. I love your laugh, I think your smile is beautiful, and the kindness I have seen in you is something I will always appreciate.',
    'I once wished for the simplest kind of best-friend friendship: random pictures, little updates, silly stories, and a message asking which photo should go online. Not presents, not grand gestures. Just those ordinary pieces of someone’s day. Life took us in different directions, and I know you have started a new chapter now. I do not expect those things; I only wanted to tell you that the thought was once precious to me.',
    'I think our last meeting was sometime in 2023. It feels strange how quickly time passes. Even so, I sincerely wish you a life full of peace, happiness, good health, and beautiful opportunities. May you do wonderful things, keep smiling, and always be surrounded by people who value you.',
    'If our paths cross again, I hope we get to share a smile and a little conversation. Until then, my good wishes are with you.',
    'Happy Birthday, my friend.',
  ],
  closing: '— From someone who is grateful to have known you.',
  signature: 'Happy Birthday, Emi.',
};

const NAV_SECTIONS = [
  { id: 'reveal', label: 'Reveal' },
  { id: 'memories', label: 'Memories' },
  { id: 'little-things', label: 'About You' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'letter', label: 'Letter' },
  { id: 'wish', label: 'Wish' },
  { id: 'finale', label: 'Finale' },
];

interface EditorialImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
}

const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  priority = false,
  fit = 'cover',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#12293B] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`w-full h-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover object-top'
          } transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center p-5 text-center border border-[#9CD5E4]/25 bg-[radial-gradient(circle_at_top,rgba(30,127,163,0.45),rgba(14,34,51,0.98))]">
          <span className="font-['Cormorant_Garamond'] text-2xl text-[#CBEBF2] tracking-wide mb-2">
            Winter Frame
          </span>
          <div className="w-8 h-px bg-[#9CD5E4]/50 mb-2" />
          <p className="font-['Manrope'] text-[10px] uppercase tracking-[0.2em] text-[#F2F9FC]/70">
            {title || 'Portrait'}
          </p>
        </div>
      )}
    </div>
  );
};

const SnowfallOverlay: React.FC = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 44 }, (_, i) => ({
        id: i,
        left: `${(i * 23 + 5) % 100}%`,
        size: i % 4 === 0 ? 5 : (i % 3) + 2,
        opacity: 0.25 + (i % 5) * 0.14,
        duration: `${8 + (i % 9) * 1.4}s`,
        delay: `-${(i % 11) * 1.2}s`,
        drift: i % 2 === 0 ? '26px' : '-26px',
      })),
    []
  );

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snow-flake absolute -top-4 rounded-full bg-[#E9F7FC]"
          style={
            {
              left: f.left,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              '--snow-dur': f.duration,
              '--snow-drift': f.drift,
              animationDelay: f.delay,
              boxShadow: '0 0 8px rgba(191, 229, 238, 0.55)',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

const FourColumnSnowMarquee: React.FC<{
  photos: PhotoItem[];
  onSelectPhoto: (index: number) => void;
}> = ({ photos, onSelectPhoto }) => {
  const columns = useMemo(() => {
    const cols: PhotoItem[][] = [[], [], [], []];
    photos.forEach((photo, idx) => {
      cols[idx % 4].push(photo);
    });
    return cols;
  }, [photos]);

  return (
    <div
      className="relative h-[78vh] min-h-[520px] max-h-[820px] overflow-hidden rounded-xl border border-[#8FD0E0]/25 bg-[#0C1D2C]/80 p-3 sm:p-5"
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.92) 14%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.92) 86%, transparent 100%)',
        maskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.92) 14%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.92) 86%, transparent 100%)',
      }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-full">
        {columns.map((colPhotos, colIdx) => {
          const repeated = [...colPhotos, ...colPhotos];
          const isUp = colIdx % 2 === 0;
          return (
            <div key={colIdx} className="relative h-full overflow-hidden">
              <div
                className={`flex flex-col gap-4 ${
                  isUp ? 'marquee-col-up' : 'marquee-col-down'
                }`}
                style={
                  {
                    '--marquee-duration': `${34 + colIdx * 5}s`,
                  } as React.CSSProperties
                }
              >
                {repeated.map((photo, rIdx) => (
                  <button
                    key={`${colIdx}-${photo.id}-${rIdx}`}
                    type="button"
                    onClick={() => onSelectPhoto(photo.id - 1)}
                    className="group relative w-full text-left rounded-lg overflow-hidden border border-[#9CD5E4]/20 bg-[#132C40] p-1.5 shadow-lg transition-all duration-500 hover:border-[#78C7DC]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9CD5E4]"
                  >
                    <EditorialImage
                      src={photo.src}
                      alt={photo.title}
                      title={photo.title}
                      className="aspect-[3/4] w-full rounded"
                      imgClassName="group-hover:scale-105"
                    />
                    <div className="pt-2 pb-1 px-1">
                      <p className="font-['Cormorant_Garamond'] text-sm text-[#F2F9FC] truncate">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const useInView = (threshold = 0.12) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
};

const RevealBlock: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const { ref, isVisible } = useInView(0.12);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function App() {
  const [envelopeStep, setEnvelopeStep] = useState<
    'sealed' | 'opening' | 'opened'
  >('sealed');
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });

  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});
  const [letterOpen, setLetterOpen] = useState(false);
  const [wishMade, setWishMade] = useState(false);

  const [activeSection, setActiveSection] = useState('reveal');
  const [scrollProgress, setScrollProgress] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [audioError, setAudioError] = useState(false);

  const visibleCollagePhotos = useMemo(() => {
    if (showAllPhotos) return ALL_PHOTOS;
    return CURATED_COLLAGE_IDS.map(
      (id) => ALL_PHOTOS.find((p) => p.id === id) || ALL_PHOTOS[0]
    );
  }, [showAllPhotos]);

  const handleOpenInvitation = () => {
    if (envelopeStep !== 'sealed') return;
    setEnvelopeStep('opening');
    setTimeout(() => {
      setEnvelopeStep('opened');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1550);
  };

  const handleRelive = () => {
    setWishMade(false);
    setLetterOpen(false);
    setShowAllPhotos(false);
    setEnvelopeStep('sealed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (envelopeStep !== 'opened') return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setScrollProgress(progress);

      let current = NAV_SECTIONS[0].id;
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = sec.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [envelopeStep]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const nextPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % ALL_PHOTOS.length
    );
  }, []);
  const prevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, closeLightbox, nextPhoto, prevPhoto]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        setAudioError(false);
        await el.play();
        setIsPlaying(true);
      } catch {
        setAudioError(true);
        setIsPlaying(false);
      }
    }
  };

  const toggleCard = (id: string) => {
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderCardIcon = (icon: AppreciationCard['icon']) => {
    const cls = 'w-5 h-5 text-[#7FD0E4]';
    switch (icon) {
      case 'smile':
        return <Smile className={cls} />;
      case 'star':
        return <Star className={cls} />;
      case 'feather':
        return <Feather className={cls} />;
      case 'heart':
        return <Heart className={cls} />;
      default:
        return <Sparkles className={cls} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0D2132] text-[#F2F9FC] font-['Manrope'] relative overflow-x-clip selection:bg-[#6BC4DC] selection:text-[#0B1B29]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@300;400;500;600&display=swap');

        html {
          scroll-behavior: smooth;
          background-color: #0D2132;
        }

        @keyframes snowFall {
          0% { transform: translate3d(0, -10vh, 0); }
          50% { transform: translate3d(var(--snow-drift, 24px), 52vh, 0); }
          100% { transform: translate3d(0, 112vh, 0); }
        }
        .snow-flake {
          animation: snowFall var(--snow-dur, 12s) linear infinite;
        }

        @keyframes marqueeUp {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, -50%, 0); }
        }
        @keyframes marqueeDown {
          0% { transform: translate3d(0, -50%, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .marquee-col-up {
          animation: marqueeUp var(--marquee-duration, 36s) linear infinite;
          will-change: transform;
        }
        .marquee-col-down {
          animation: marqueeDown var(--marquee-duration, 40s) linear infinite;
          will-change: transform;
        }
        .marquee-col-up:hover,
        .marquee-col-down:hover {
          animation-play-state: paused;
        }

        @keyframes cardFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .envelope-float {
          animation: cardFloat 4.8s ease-in-out infinite;
        }
        @keyframes sealHalo {
          0%, 100% { box-shadow: 0 0 0 0 rgba(156, 213, 228, 0.45); }
          50% { box-shadow: 0 0 0 14px rgba(156, 213, 228, 0); }
        }
        .seal-pulse {
          animation: sealHalo 2.6s ease-in-out infinite;
        }

        @keyframes flicker {
          0%, 100% { transform: scaleY(1) scaleX(1) rotate(-1deg); opacity: 1; }
          25% { transform: scaleY(1.08) scaleX(0.95) rotate(1.5deg); opacity: 0.92; }
          50% { transform: scaleY(0.94) scaleX(1.04) rotate(-2deg); opacity: 0.98; }
          75% { transform: scaleY(1.05) scaleX(0.97) rotate(1deg); opacity: 0.95; }
        }
        .flame-animate {
          transform-origin: bottom center;
          animation: flicker 1.8s ease-in-out infinite;
        }

        @keyframes riseFade {
          0% { transform: translateY(0) scale(0.7); opacity: 0.85; }
          100% { transform: translateY(-72px) scale(1.65); opacity: 0; }
        }
        .smoke-rise {
          animation: riseFade 2.4s ease-out forwards;
        }

        @keyframes eqBar {
          0%, 100% { height: 4px; }
          50% { height: 14px; }
        }
        .eq-bar-1 { animation: eqBar 0.7s ease-in-out infinite; }
        .eq-bar-2 { animation: eqBar 0.55s ease-in-out infinite 0.15s; }
        .eq-bar-3 { animation: eqBar 0.8s ease-in-out infinite 0.3s; }

        @media (prefers-reduced-motion: reduce) {
          .snow-flake, .marquee-col-up, .marquee-col-down, .envelope-float, .seal-pulse,
          .flame-animate, .smoke-rise, .eq-bar-1, .eq-bar-2, .eq-bar-3 {
            animation: none !important;
          }
          html { scroll-behavior: auto; }
        }
      `}</style>

      <SnowfallOverlay />

      {envelopeStep === 'opened' && (
        <div
          className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-[#F2F9FC]/10"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#7FD0E4] transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      )}

      {envelopeStep !== 'opened' && (
        <section
          aria-label="Birthday Invitation"
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D2132] px-6 transition-all duration-700 ${
            envelopeStep === 'opening' ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at center, rgba(30,127,163,0.34) 0%, rgba(13,33,50,0.98) 68%)',
            }}
          />

          <div className="relative z-10 w-full max-w-md text-center">
            <p className="font-['Caveat'] text-2xl sm:text-3xl text-[#BFE5EE] mb-2">
              {BIRTHDAY_CONFIG.birthdayDate} · For {BIRTHDAY_CONFIG.recipientName}
            </p>
            <h1 className="font-['Cormorant_Garamond'] text-3xl sm:text-4xl font-normal tracking-wide text-[#F2F9FC] mb-9">
              A little something, made just for you.
            </h1>

            <div
              className="relative mx-auto w-[310px] sm:w-[350px] h-[220px] sm:h-[240px] mb-10 [perspective:1200px] envelope-float"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5;
                const py = (e.clientY - rect.top) / rect.height - 0.5;
                setCardTilt({ x: -py * 14, y: px * 16 });
              }}
              onMouseLeave={() => setCardTilt({ x: 0, y: 0 })}
            >
              <div
                className="relative w-full h-full transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="absolute inset-0 rounded-lg bg-[#122C42] border border-[#8FD0E0]/40 shadow-[0_24px_60px_rgba(0,0,0,0.55)]" />

                <div
                  className={`absolute left-4 right-4 top-4 bottom-4 rounded-md bg-[#EBF6FA] text-[#0D2132] flex flex-col items-center justify-center px-5 shadow-2xl transition-all duration-1000 ease-out ${
                    envelopeStep === 'opening'
                      ? '-translate-y-28 scale-105 opacity-100'
                      : 'translate-y-0 opacity-95'
                  }`}
                >
                  <span className="font-['Manrope'] text-[10px] uppercase tracking-[0.26em] text-[#176887] mb-1">
                    Winter Edition
                  </span>
                  <p className="font-['Cormorant_Garamond'] text-2xl text-[#0D2132] italic">
                    A Little World
                  </p>
                  <div className="w-10 h-px bg-[#1E7FA3] my-2" />
                  <p className="font-['Caveat'] text-xl text-[#176887]">
                    Happy Birthday, {BIRTHDAY_CONFIG.recipientName}
                  </p>
                </div>

                <div
                  className="absolute inset-0 rounded-lg pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 42%, #184963 42%)',
                    clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)',
                  }}
                />

                <div
                  className={`absolute top-0 left-0 right-0 h-[130px] origin-top transition-transform duration-700 ease-in-out ${
                    envelopeStep === 'opening'
                      ? '[transform:rotateX(170deg)] z-0'
                      : '[transform:rotateX(0deg)] z-20'
                  }`}
                  style={{
                    backgroundColor: '#1E7FA3',
                    clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  }}
                />

                <button
                  type="button"
                  onClick={handleOpenInvitation}
                  aria-label="Break seal and open invitation"
                  className={`seal-pulse absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-30 w-16 h-16 rounded-full bg-[#BFE5EE] text-[#0D2132] border-2 border-[#F2F9FC]/80 shadow-[0_8px_24px_rgba(0,0,0,0.45)] flex items-center justify-center font-['Cormorant_Garamond'] text-2xl font-semibold transition-all duration-500 cursor-pointer hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2F9FC] ${
                    envelopeStep === 'opening'
                      ? 'scale-150 opacity-0 pointer-events-none'
                      : 'scale-100 opacity-100'
                  }`}
                >
                  {BIRTHDAY_CONFIG.recipientName.charAt(0)}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#7FD0E4] text-[#0B1B29] font-['Manrope'] text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] hover:bg-[#BFE5EE] transition-colors shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2F9FC]"
            >
              Open Your Surprise
            </button>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => setEnvelopeStep('opened')}
                className="text-xs tracking-[0.18em] uppercase text-[#F2F9FC]/50 hover:text-[#BFE5EE] transition-colors"
              >
                Skip Intro
              </button>
            </div>
          </div>
        </section>
      )}

      <main
        className={`transition-opacity duration-700 ${
          envelopeStep === 'opened' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Section navigation"
          className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
        >
          {NAV_SECTIONS.map((sec) => {
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="group flex items-center gap-2.5 focus:outline-none"
                aria-label={`Jump to ${sec.label}`}
              >
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] transition-opacity ${
                    active
                      ? 'text-[#8FD0E0] opacity-100'
                      : 'text-[#F2F9FC]/60 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {sec.label}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    active
                      ? 'w-2.5 h-2.5 bg-[#8FD0E0]'
                      : 'w-1.5 h-1.5 bg-[#F2F9FC]/35 group-hover:bg-[#8FD0E0]/80'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed top-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0D2132]/90 border border-[#8FD0E0]/25 backdrop-blur-md shadow-xl max-w-[94vw] overflow-x-auto"
        >
          {NAV_SECTIONS.slice(0, 6).map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                activeSection === sec.id
                  ? 'bg-[#7FD0E4] text-[#0B1B29] font-semibold'
                  : 'text-[#F2F9FC]/70'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </nav>

        <section
          id="reveal"
          className="relative min-h-screen flex items-center justify-center px-6 sm:px-10 lg:px-16 py-24 overflow-hidden"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 72% 40%, rgba(30,127,163,0.42) 0%, rgba(13,33,50,1) 70%)',
            }}
          />

          <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[#8FD0E0]" />
                <span className="font-['Manrope'] text-xs uppercase tracking-[0.26em] text-[#9CD5E4]">
                  {BIRTHDAY_CONFIG.birthdayDate} · Winter Edition
                </span>
              </div>

              <h1 className="font-['Cormorant_Garamond'] text-5xl sm:text-6xl xl:text-7xl font-normal leading-[1.06] text-[#F2F9FC] mb-6">
                Today, the World Celebrates{' '}
                <span className="italic text-[#8FD0E0]">You.</span>
              </h1>

              <p className="font-['Manrope'] text-sm sm:text-base text-[#F2F9FC]/80 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
                {BIRTHDAY_CONFIG.birthdaySubtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
                <span className="font-['Caveat'] text-3xl text-[#BFE5EE]">
                  Happy Birthday, {BIRTHDAY_CONFIG.recipientName}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('memories')}
                  className="px-6 py-2.5 rounded-full border border-[#8FD0E0]/60 text-[#F2F9FC] text-xs uppercase tracking-[0.2em] hover:bg-[#7FD0E4] hover:text-[#0B1B29] transition-colors"
                >
                  Begin the Journey
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
                <div
                  className="absolute -inset-3 translate-x-3 translate-y-3 border border-[#8FD0E0]/35 rounded-sm pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  onClick={() => setLightboxIndex(62)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setLightboxIndex(62)}
                  aria-label="Open featured hero portrait in full screen"
                  className="relative cursor-pointer group border border-[#8FD0E0]/45 p-2 bg-[#0D2132] shadow-2xl"
                >
                  <EditorialImage
                    src={BIRTHDAY_CONFIG.heroPortrait}
                    alt={BIRTHDAY_CONFIG.heroPortraitAlt}
                    title="The Favorite Portrait"
                    priority
                    className="aspect-[4/5] w-full"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] text-[#F2F9FC]/75">
                    <span className="font-['Caveat'] text-lg text-[#BFE5EE]">
                      the favorite frame
                    </span>
                    <span className="uppercase tracking-[0.2em] text-[#8FD0E0]">
                      29 Dec
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="memories"
          className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#8FD0E0]/15"
        >
          <div className="max-w-7xl mx-auto">
            <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="font-['Manrope'] text-xs uppercase tracking-[0.26em] text-[#8FD0E0] mb-3">
                  Scene 03 · Archive
                </p>
                <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F2F9FC]">
                  A Journey Through Memories
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowAllPhotos((prev) => !prev)}
                className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#8FD0E0]/50 text-xs uppercase tracking-[0.18em] text-[#F2F9FC] hover:bg-[#7FD0E4] hover:text-[#0B1B29] transition-colors"
              >
                {showAllPhotos ? (
                  <>
                    <Layers className="w-3.5 h-3.5" />
                    Curated Collage
                  </>
                ) : (
                  <>
                    <Grid className="w-3.5 h-3.5" />
                    View All 88 Frames
                  </>
                )}
              </button>
            </RevealBlock>

            {!showAllPhotos ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {visibleCollagePhotos.map((photo, idx) => {
                  const layoutStyles = [
                    'lg:col-span-5 lg:mt-6 -rotate-1',
                    'lg:col-span-4 lg:-mt-4 rotate-1',
                    'lg:col-span-3 lg:mt-16 -rotate-2',
                    'lg:col-span-4 lg:-mt-8 rotate-1',
                    'lg:col-span-5 lg:mt-4 -rotate-1',
                    'lg:col-span-3 lg:mt-20 rotate-2',
                    'lg:col-span-3 lg:-mt-6 -rotate-1',
                    'lg:col-span-5 lg:mt-2 rotate-1',
                    'lg:col-span-4 lg:mt-12 -rotate-1',
                    'lg:col-span-5 lg:-mt-4 rotate-1',
                    'lg:col-span-4 lg:mt-8 -rotate-2',
                    'lg:col-span-3 lg:mt-0 rotate-1',
                  ];
                  const aspectMap = {
                    portrait: 'aspect-[4/5]',
                    tall: 'aspect-[3/4]',
                    square: 'aspect-[4/5]',
                    landscape: 'aspect-[4/3]',
                  };
                  const isFav = photo.id === BIRTHDAY_CONFIG.heroFrameNumber;
                  return (
                    <RevealBlock
                      key={photo.id}
                      delay={idx * 40}
                      className={`${layoutStyles[idx % layoutStyles.length]} hover:rotate-0 hover:z-20 transition-all duration-500`}
                    >
                      <figure
                        onClick={() => setLightboxIndex(photo.id - 1)}
                        className="group cursor-pointer p-2.5 bg-[#12293C] border border-[#8FD0E0]/25 shadow-xl"
                      >
                        <EditorialImage
                          src={photo.src}
                          alt={photo.title}
                          title={photo.title}
                          className={`${aspectMap[photo.aspect]} w-full`}
                          imgClassName="group-hover:scale-105 group-hover:brightness-105"
                        />
                        <figcaption className="pt-3 flex items-baseline justify-between gap-2">
                          <span className="font-['Cormorant_Garamond'] text-lg text-[#F2F9FC] group-hover:text-[#8FD0E0] transition-colors">
                            {photo.title}
                          </span>
                          <span className="font-['Caveat'] text-lg text-[#BFE5EE]">
                            {isFav ? 'Frame 84' : 'winter frame'}
                          </span>
                        </figcaption>
                      </figure>
                    </RevealBlock>
                  );
                })}
              </div>
            ) : (
              <FourColumnSnowMarquee
                photos={ALL_PHOTOS}
                onSelectPhoto={(idx) => setLightboxIndex(idx)}
              />
            )}
          </div>
        </section>

        <section
          id="little-things"
          className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#112A3E] border-t border-[#8FD0E0]/15"
        >
          <div className="max-w-6xl mx-auto">
            <RevealBlock className="text-center max-w-2xl mx-auto mb-16">
              <p className="font-['Manrope'] text-xs uppercase tracking-[0.26em] text-[#8FD0E0] mb-3">
                Scene 04 · Appreciation
              </p>
              <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-normal text-[#F2F9FC] mb-4">
                Little Things About You
              </h2>
              <p className="text-sm text-[#F2F9FC]/70">
                Tap each card below to reveal a quiet note written for you.
              </p>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {APPRECIATION_CARDS.map((card, idx) => {
                const isOpen = !!openCards[card.id];
                return (
                  <RevealBlock
                    key={card.id}
                    delay={idx * 60}
                    className={
                      idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                    }
                  >
                    <button
                      type="button"
                      onClick={() => toggleCard(card.id)}
                      aria-expanded={isOpen}
                      className={`w-full text-left p-7 rounded-sm border transition-all duration-500 flex flex-col justify-between min-h-[210px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8FD0E0] ${
                        isOpen
                          ? 'bg-[#194A64]/70 border-[#8FD0E0]/70 shadow-2xl'
                          : 'bg-[#0D2132]/85 border-[#8FD0E0]/25 hover:border-[#8FD0E0]/60'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="w-10 h-10 rounded-full border border-[#8FD0E0]/35 flex items-center justify-center bg-[#0D2132]/70">
                            {renderCardIcon(card.icon)}
                          </div>
                          <span className="font-['Caveat'] text-xl text-[#BFE5EE]">
                            {card.annotation}
                          </span>
                        </div>

                        <h3 className="font-['Cormorant_Garamond'] text-2xl sm:text-3xl text-[#F2F9FC] mb-3">
                          {card.category}
                        </h3>

                        {isOpen ? (
                          <p className="font-['Manrope'] text-sm text-[#F2F9FC]/90 leading-relaxed">
                            {card.message}
                          </p>
                        ) : (
                          <p className="text-xs uppercase tracking-[0.2em] text-[#8FD0E0]/85 mt-4">
                            {card.shortHint} →
                          </p>
                        )}
                      </div>
                    </button>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="timeline"
          className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#8FD0E0]/15"
        >
          <div className="max-w-5xl mx-auto">
            <RevealBlock className="text-center mb-20">
              <p className="font-['Manrope'] text-xs uppercase tracking-[0.26em] text-[#8FD0E0] mb-3">
                Scene 05 · Chronology
              </p>
              <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-normal text-[#F2F9FC]">
                The Memory Timeline
              </h2>
            </RevealBlock>

            <div className="relative">
              <div
                className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[#8FD0E0]/30"
                aria-hidden="true"
              />
              <div
                className="md:hidden absolute left-4 top-0 bottom-0 w-px bg-[#8FD0E0]/30"
                aria-hidden="true"
              />

              <div className="space-y-16 md:space-y-24">
                {TIMELINE_MEMORIES.map((mem, idx) => {
                  const isLeft = idx % 2 === 0;
                  const photo =
                    ALL_PHOTOS.find((p) => p.id === mem.photoId) ||
                    ALL_PHOTOS[62];
                  return (
                    <RevealBlock
                      key={mem.id}
                      className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center pl-12 md:pl-0"
                    >
                      <span
                        className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-3 w-2.5 h-2.5 rounded-full bg-[#8FD0E0] ring-4 ring-[#0D2132]"
                        aria-hidden="true"
                      />

                      <div
                        className={`${
                          isLeft
                            ? 'md:text-right md:pr-10 md:order-1'
                            : 'md:text-left md:pl-10 md:order-2'
                        }`}
                      >
                        <span className="font-['Manrope'] text-xs uppercase tracking-[0.22em] text-[#8FD0E0]">
                          {mem.date}
                        </span>
                        <h3 className="font-['Cormorant_Garamond'] text-3xl sm:text-4xl text-[#F2F9FC] mt-2 mb-3">
                          {mem.title}
                        </h3>
                        <p className="text-sm text-[#F2F9FC]/80 leading-relaxed mb-3">
                          {mem.description}
                        </p>
                        <span className="font-['Caveat'] text-xl text-[#BFE5EE]">
                          {mem.note}
                        </span>
                      </div>

                      <div
                        className={`${
                          isLeft ? 'md:pl-10 md:order-2' : 'md:pr-10 md:order-1'
                        }`}
                      >
                        <div
                          onClick={() => setLightboxIndex(photo.id - 1)}
                          className="cursor-pointer group p-2 bg-[#12293C] border border-[#8FD0E0]/25 shadow-xl max-w-sm"
                        >
                          <EditorialImage
                            src={photo.src}
                            alt={mem.title}
                            title={mem.title}
                            className="aspect-[4/5] w-full"
                            imgClassName="group-hover:scale-105"
                          />
                        </div>
                      </div>
                    </RevealBlock>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          id="letter"
          className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#112A3E] border-t border-[#8FD0E0]/15"
        >
          <div className="max-w-3xl mx-auto text-center">
            <RevealBlock>
              <p className="font-['Manrope'] text-xs uppercase tracking-[0.26em] text-[#8FD0E0] mb-3">
                Scene 06 · Stationery
              </p>
              <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-normal text-[#F2F9FC] mb-10">
                The Secret Letter
              </h2>

              {!letterOpen ? (
                <div className="mx-auto max-w-lg p-10 sm:p-12 rounded-sm border border-[#8FD0E0]/45 bg-[#ECF7FB] text-[#0D2132] shadow-2xl">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#184963] text-[#BFE5EE] flex items-center justify-center mb-5 font-['Cormorant_Garamond'] text-xl font-semibold">
                    {BIRTHDAY_CONFIG.recipientName.charAt(0)}
                  </div>
                  <p className="font-['Caveat'] text-2xl text-[#176887] mb-2">
                    Folded with care for {BIRTHDAY_CONFIG.recipientName}
                  </p>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#0D2132]/65 mb-8">
                    {SECRET_LETTER.date}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLetterOpen(true)}
                    className="px-8 py-3 rounded-full bg-[#184963] text-[#F2F9FC] text-xs uppercase tracking-[0.2em] hover:bg-[#0D2132] transition-colors"
                  >
                    Read My Letter
                  </button>
                </div>
              ) : (
                <article className="text-left p-8 sm:p-14 rounded-sm border border-[#8FD0E0]/50 bg-[#ECF7FB] text-[#0D2132] shadow-2xl transition-all duration-700">
                  <div className="flex items-center justify-between border-b border-[#184963]/20 pb-4 mb-8">
                    <span className="font-['Cormorant_Garamond'] text-2xl italic text-[#176887]">
                      {SECRET_LETTER.salutation}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#0D2132]/65">
                      {SECRET_LETTER.date}
                    </span>
                  </div>

                  <div className="space-y-5 font-['Manrope'] text-sm sm:text-base leading-[1.9] text-[#0D2132]/90">
                    {SECRET_LETTER.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div className="mt-10 pt-6 border-t border-[#184963]/20">
                    <p className="text-sm italic text-[#0D2132]/80 mb-2">
                      {SECRET_LETTER.closing}
                    </p>
                    <p className="font-['Caveat'] text-3xl text-[#176887]">
                      {SECRET_LETTER.signature}
                    </p>
                  </div>
                </article>
              )}
            </RevealBlock>
          </div>
        </section>

        <section
          id="wish"
          className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-[#8FD0E0]/15 overflow-hidden"
        >
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
            style={{
              background: wishMade
                ? 'radial-gradient(circle at center, rgba(127,208,228,0.12) 0%, rgba(13,33,50,1) 62%)'
                : 'radial-gradient(circle at center, rgba(191,229,238,0.22) 0%, rgba(13,33,50,1) 64%)',
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <RevealBlock>
              <p className="font-['Manrope'] text-xs uppercase tracking-[0.26em] text-[#8FD0E0] mb-3">
                Scene 07 · A Quiet Wish
              </p>
              <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-normal text-[#F2F9FC] mb-10">
                Make a Wish
              </h2>

              <div className="relative mx-auto w-[260px] h-[240px] flex items-end justify-center mb-8">
                {wishMade && (
                  <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 flex gap-4">
                    <span className="smoke-rise w-2 h-2 rounded-full bg-[#BFE5EE]/80" />
                    <span
                      className="smoke-rise w-3 h-3 rounded-full bg-[#F2F9FC]/55"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="smoke-rise w-1.5 h-1.5 rounded-full bg-[#7FD0E4]/85"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                )}

                <svg
                  viewBox="0 0 260 240"
                  className="w-full h-full overflow-visible"
                  role="img"
                  aria-label="Birthday cake with a single candle"
                >
                  <ellipse
                    cx="130"
                    cy="214"
                    rx="112"
                    ry="14"
                    fill="#122C42"
                    stroke="#8FD0E0"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="48"
                    y="150"
                    width="164"
                    height="62"
                    rx="8"
                    fill="#1E7FA3"
                    stroke="#BFE5EE"
                    strokeWidth="1"
                  />
                  <path
                    d="M48 156 Q68 172 88 156 T128 156 T168 156 T212 156 L212 150 Q212 146 204 146 L56 146 Q48 146 48 150 Z"
                    fill="#F2F9FC"
                    opacity="0.92"
                  />
                  <rect
                    x="78"
                    y="104"
                    width="104"
                    height="46"
                    rx="7"
                    fill="#176887"
                    stroke="#BFE5EE"
                    strokeWidth="1"
                  />
                  <path
                    d="M78 110 Q94 124 110 110 T142 110 T182 110 L182 104 Q182 100 175 100 L85 100 Q78 100 78 104 Z"
                    fill="#F2F9FC"
                    opacity="0.95"
                  />
                  <rect
                    x="125"
                    y="62"
                    width="10"
                    height="40"
                    rx="2"
                    fill="#F2F9FC"
                    stroke="#8FD0E0"
                    strokeWidth="0.8"
                  />
                  <line
                    x1="130"
                    y1="54"
                    x2="130"
                    y2="62"
                    stroke="#0D2132"
                    strokeWidth="1.5"
                  />
                  {!wishMade && (
                    <g className="flame-animate">
                      <ellipse
                        cx="130"
                        cy="44"
                        rx="14"
                        ry="18"
                        fill="#BFE5EE"
                        opacity="0.35"
                      />
                      <path
                        d="M130 28 C139 40 137 54 130 54 C123 54 121 40 130 28 Z"
                        fill="#E8F8FC"
                      />
                      <path
                        d="M130 36 C134 44 133 52 130 52 C127 52 126 44 130 36 Z"
                        fill="#FFFFFF"
                      />
                    </g>
                  )}
                </svg>
              </div>

              {!wishMade ? (
                <button
                  type="button"
                  onClick={() => setWishMade(true)}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#7FD0E4] text-[#0B1B29] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#BFE5EE] transition-colors shadow-xl"
                >
                  <Sun className="w-4 h-4" />
                  Make a Wish
                </button>
              ) : (
                <div className="max-w-md mx-auto p-6 rounded-sm border border-[#8FD0E0]/40 bg-[#184963]/45">
                  <p className="font-['Caveat'] text-3xl text-[#BFE5EE] mb-2">
                    Your wish is kept in the winter sky.
                  </p>
                  <p className="text-sm text-[#F2F9FC]/85 leading-relaxed">
                    May every quiet hope you held in your heart tonight unfold beautifully in the year ahead, {BIRTHDAY_CONFIG.recipientName}.
                  </p>
                </div>
              )}
            </RevealBlock>
          </div>
        </section>

        <section
          id="finale"
          className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 py-28 bg-[#0B1C2B] border-t border-[#8FD0E0]/15 overflow-hidden text-center"
        >
          <RevealBlock className="relative z-10 max-w-2xl mx-auto">
            <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-8 p-1 rounded-full border border-[#8FD0E0]/70 overflow-hidden shadow-2xl">
              <EditorialImage
                src={BIRTHDAY_CONFIG.finalPortrait}
                alt={BIRTHDAY_CONFIG.finalPortraitAlt}
                title="Final Portrait"
                className="w-full h-full rounded-full"
              />
            </div>

            <p className="font-['Manrope'] text-xs uppercase tracking-[0.26em] text-[#8FD0E0] mb-4">
              Scene 08 · Finale
            </p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F2F9FC] mb-6">
              If I Could Wish One Thing for You...
            </h2>
            <p className="font-['Manrope'] text-sm sm:text-base text-[#F2F9FC]/80 leading-relaxed mb-8">
              It would be that you always see yourself with the same warmth, pride, and quiet admiration that this little world was built to reflect back to you.
            </p>

            <p className="font-['Caveat'] text-3xl text-[#BFE5EE] mb-10">
              Made with love, just for you.
            </p>

            <button
              type="button"
              onClick={handleRelive}
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full border border-[#8FD0E0]/60 text-[#F2F9FC] text-xs uppercase tracking-[0.2em] hover:bg-[#7FD0E4] hover:text-[#0B1B29] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Relive This Little World
            </button>
          </RevealBlock>
        </section>
      </main>

      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen photo viewer"
          className="fixed inset-0 z-50 bg-[#07131D]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX.current;
            if (diff > 50) prevPhoto();
            if (diff < -50) nextPhoto();
            touchStartX.current = null;
          }}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close viewer"
            className="absolute top-5 right-5 p-2.5 rounded-full border border-[#8FD0E0]/40 text-[#F2F9FC] hover:bg-[#7FD0E4] hover:text-[#0B1B29] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={prevPhoto}
            aria-label="Previous photograph"
            className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full border border-[#8FD0E0]/40 text-[#F2F9FC] hover:bg-[#7FD0E4] hover:text-[#0B1B29] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextPhoto}
            aria-label="Next photograph"
            className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full border border-[#8FD0E0]/40 text-[#F2F9FC] hover:bg-[#7FD0E4] hover:text-[#0B1B29] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="w-full max-w-5xl flex flex-col items-center">
            <div className="inline-flex items-center justify-center border border-[#8FD0E0]/40 p-2 bg-[#0D2132] rounded-sm shadow-2xl">
              <EditorialImage
                src={ALL_PHOTOS[lightboxIndex].src}
                alt={ALL_PHOTOS[lightboxIndex].title}
                title={ALL_PHOTOS[lightboxIndex].title}
                priority
                fit="contain"
                className="bg-[#0B1C2B]"
                imgClassName="!w-auto !h-auto max-w-[90vw] max-h-[78vh] object-contain"
              />
            </div>

            <div className="mt-5 text-center max-w-xl">
              <h3 className="font-['Cormorant_Garamond'] text-2xl text-[#F2F9FC] mb-1">
                {ALL_PHOTOS[lightboxIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-[#F2F9FC]/75">
                {ALL_PHOTOS[lightboxIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}

      <audio
  key={BIRTHDAY_CONFIG.audioSrc}
  ref={audioRef}
  src={BIRTHDAY_CONFIG.audioSrc}
  loop
  preload="metadata"
  onCanPlay={() => setAudioError(false)}
  onError={() => {
    setAudioError(true);
    setIsPlaying(false);
  }}
/>

      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-[#0D2132]/90 border border-[#8FD0E0]/40 backdrop-blur-md shadow-2xl">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={
            audioError
              ? `Add ${BIRTHDAY_CONFIG.audioSrc} to enable music`
              : BIRTHDAY_CONFIG.audioTitle
          }
          className="w-8 h-8 rounded-full bg-[#7FD0E4] text-[#0B1B29] flex items-center justify-center hover:bg-[#BFE5EE] transition-colors shrink-0"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 ml-0.5" />
          )}
        </button>

        <div className="flex items-end gap-[2px] h-4 w-4 shrink-0" aria-hidden="true">
          <span className={`w-[3px] rounded-full bg-[#8FD0E0] ${isPlaying ? 'eq-bar-1' : 'h-1'}`} />
          <span className={`w-[3px] rounded-full bg-[#BFE5EE] ${isPlaying ? 'eq-bar-2' : 'h-2'}`} />
          <span className={`w-[3px] rounded-full bg-[#8FD0E0] ${isPlaying ? 'eq-bar-3' : 'h-1.5'}`} />
        </div>

        <button
          type="button"
          onClick={() => setIsMuted((m) => !m)}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          className="text-[#F2F9FC]/75 hover:text-[#8FD0E0] transition-colors"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            setVolume(val);
            if (val > 0 && isMuted) setIsMuted(false);
          }}
          aria-label="Audio volume"
          className="hidden sm:block w-16 accent-[#7FD0E4] cursor-pointer"
        />

        {audioError && (
          <span className="hidden md:inline-flex items-center gap-1 text-[10px] text-[#BFE5EE] pr-1">
            <Music className="w-3 h-3" />
            Add mp3
          </span>
        )}
      </div>

      {envelopeStep === 'opened' && scrollProgress > 0.18 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-4 left-4 z-40 w-10 h-10 rounded-full bg-[#0D2132]/90 border border-[#8FD0E0]/40 text-[#F2F9FC] hover:bg-[#7FD0E4] hover:text-[#0B1B29] transition-colors flex items-center justify-center shadow-xl"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}