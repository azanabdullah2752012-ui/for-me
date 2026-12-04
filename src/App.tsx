import React from 'react';
import { DataProvider, useData } from './context/DataContext';
import { StardustCanvas } from './components/common/StardustCanvas';
import { Celestial3DCanvas } from './components/common/Celestial3DCanvas';
import { GlobalYouTubePlayer } from './components/audio/GlobalYouTubePlayer';
import { WallpaperHUDView } from './views/WallpaperHUDView';

const SanctuaryLayout: React.FC = () => {
  const { 
    wallpaperTheme,
    wallpaperSettings,
    appTheme
  } = useData();

  const isLight = appTheme === 'light';
  const rawBgImage = wallpaperSettings?.backgroundImage;
  const resolvedBgImage = rawBgImage
    ? (rawBgImage.startsWith('/') ? `${import.meta.env.BASE_URL}${rawBgImage.slice(1)}` : rawBgImage)
    : undefined;
  const hasPhotoBackdrop = Boolean(resolvedBgImage);

  return (
    <div 
      data-theme={wallpaperTheme}
      className={`theme-${appTheme} relative w-screen h-screen max-h-screen overflow-hidden text-[var(--text-primary)] font-sans transition-colors duration-200 ${
        isLight ? 'bg-[#f7f5f0]/95' : 'bg-[#060814]'
      }`}
    >
      {/* Accessible Skip Link (WCAG 2.2 AA) */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--card-bg-elevated)] focus:text-[var(--text-primary)] focus:rounded-xl focus:border focus:border-[var(--card-border)] focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-violet-400 font-sans text-xs font-semibold"
      >
        Skip to main content
      </a>

      {/* ── PHOTOGRAPHIC SANCTUARY BACKDROP (When active) ── */}
      {hasPhotoBackdrop && (
        <div className="pointer-events-none fixed inset-0 z-0">
          <img
            src={resolvedBgImage}
            alt=""
            aria-hidden="true"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            className="w-full h-full object-cover object-center select-none"
          />
          <div className={`absolute inset-0 ${
            isLight
              ? 'bg-gradient-to-b from-white/55 via-white/30 to-white/65'
              : 'bg-gradient-to-b from-black/45 via-black/15 to-black/60'
          }`} />
        </div>
      )}

      {/* ── LIVING STARDUST & COSMIC RIBBON WALLPAPER BACKGROUND ── */}
      <div className={hasPhotoBackdrop ? 'hidden' : 'block'}>
        <StardustCanvas />
        <Celestial3DCanvas />
      </div>

      {/* ── GLOBAL PERSISTENT YOUTUBE AUDIO ENGINE & PREVIEW ── */}
      <GlobalYouTubePlayer />

      {/* ── DREAMY ANALOG FILM GRAIN OVERLAY (Hardware-accelerated, zero blend penalty) ── */}
      <div className="pointer-events-none fixed inset-0 z-20 dreamy-grain opacity-15" />

      {/* ── WALLPAPER SANCTUARY INTERFACE ── */}
      <main id="main-content" className="w-full h-full overflow-y-auto lg:overflow-hidden relative z-10">
        <WallpaperHUDView />
      </main>
    </div>
  );
};

export default function App() {
  return (
    <DataProvider>
      <SanctuaryLayout />
    </DataProvider>
  );
}
