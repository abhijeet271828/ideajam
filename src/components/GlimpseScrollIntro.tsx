import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Volume2,
  VolumeX,
  ArrowDown,
  ChevronDown
} from 'lucide-react';
import { Glimpse } from '../types';
import { GLIMPSES, getExpandedGridTiles } from '../data/glimpses';
import { soundFx } from '../utils/audio';
import { IdeaJamLogo } from './IdeaJamLogo';

interface GlimpseScrollIntroProps {
  onSelectGlimpse: (glimpse: Glimpse) => void;
  onEnterPlatform: () => void;
}

const ENTRY_DIRECTIONS = [
  'left', 'right', 'top', 'bottom',
  'top-left', 'top-right', 'bottom-left', 'bottom-right'
] as const;
type EntryDir = typeof ENTRY_DIRECTIONS[number];

interface TileMeta {
  index: number;
  col: number;
  row: number;
  entryOrder: number;
  entryDir: EntryDir;
}

function buildTileMeta(totalTiles: number): TileMeta[] {
  const COLS = 7;
  const centerCol = 3;
  const centerRow = 2;

  const metas = Array.from({ length: totalTiles }, (_, idx) => {
    const col = idx % COLS;
    const row = Math.floor(idx / COLS);
    const dist = Math.abs(col - centerCol) + Math.abs(row - centerRow);
    return { index: idx, col, row, dist };
  });

  // Sort: center first → spiral outward clockwise
  metas.sort((a, b) => {
    if (a.dist !== b.dist) return a.dist - b.dist;
    const angleA = Math.atan2(a.col - centerCol, -(a.row - centerRow));
    const angleB = Math.atan2(b.col - centerCol, -(b.row - centerRow));
    return angleA - angleB;
  });

  return metas.map((m, orderIdx) => {
    const dx = m.col - centerCol;
    const dy = m.row - centerRow;

    let dir: EntryDir;
    if (dx === 0 && dy === 0) dir = 'top';
    else if (Math.abs(dx) > Math.abs(dy) * 1.5) dir = dx < 0 ? 'left' : 'right';
    else if (Math.abs(dy) > Math.abs(dx) * 1.5) dir = dy < 0 ? 'top' : 'bottom';
    else {
      if (dx < 0 && dy < 0) dir = 'top-left';
      else if (dx > 0 && dy < 0) dir = 'top-right';
      else if (dx < 0 && dy > 0) dir = 'bottom-left';
      else dir = 'bottom-right';
    }

    return {
      index: m.index,
      col: m.col,
      row: m.row,
      entryOrder: orderIdx,
      entryDir: dir,
    };
  });
}

function getEntryOffset(dir: EntryDir): { tx: number; ty: number } {
  const D = 1100;
  switch (dir) {
    case 'left': return { tx: -D, ty: 0 };
    case 'right': return { tx: D, ty: 0 };
    case 'top': return { tx: 0, ty: -D };
    case 'bottom': return { tx: 0, ty: D };
    case 'top-left': return { tx: -D, ty: -D };
    case 'top-right': return { tx: D, ty: -D };
    case 'bottom-left': return { tx: -D, ty: D };
    case 'bottom-right': return { tx: D, ty: D };
  }
}

// Ease-out cubic
function easeOut(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - c, 3);
}

export const GlimpseScrollIntro: React.FC<GlimpseScrollIntroProps> = ({
  onSelectGlimpse,
  onEnterPlatform,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  // 35-tile matrix (7 cols x 5 rows)
  const tiles = useMemo(() => getExpandedGridTiles(35), []);

  // Pre-compute tile metadata sorted by grid index to zip with `tiles`
  const tileMeta = useMemo<TileMeta[]>(() => {
    const meta = buildTileMeta(35);
    meta.sort((a, b) => a.index - b.index);
    return meta;
  }, []);

  const TOTAL_TILES = 35;
  // First 5 tiles (center + 4 cardinal neighbors) are pre-seated at p=0
  const PRE_SEATED_COUNT = 5;
  const ENTERING_TILES = TOTAL_TILES - PRE_SEATED_COUNT; // 30 tiles fly in one-by-one
  const TILE_WINDOW = 0.14;
  const SPREAD = 0.84;

  // Smooth scroll tracking
  useEffect(() => {
    let current = 0;
    let target = 0;
    let animId: number;

    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollable = containerRef.current.offsetHeight - window.innerHeight;
      target = Math.min(1, Math.max(0, -rect.top / Math.max(1, scrollable)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const loop = () => {
      current += (target - current) * 0.10;
      setScrollProgress(current);
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  const p = scrollProgress;

  // ─── SCROLL TIMELINE ─────────────────────────────────────────────────────
  // p: 0.00 → 0.62  : Big zoom (2.5×) starts, tiles fly in one-by-one from sides
  //                   Scale zooms out from 2.5× → 1.0× as tiles arrive
  // p: 0.62 → 0.76  : Full mosaic; gentle zoom out continues
  // p: 0.76 → 0.90  : Convergence — all tiles pull inward toward center
  // p: 0.88 → 1.00  : SVIET IDEAJAM logo reveals

  const entryPhase = Math.min(1, Math.max(0, p / 0.62));

  // Matrix scale: 2.5× at start → zooms out to 1.0 as tiles assemble → shrinks for convergence
  let matrixScale = 1;
  if (p < 0.62) {
    matrixScale = 2.5 - entryPhase * 1.5; // 2.5 → 1.0
  } else if (p < 0.76) {
    matrixScale = 1.0 - ((p - 0.62) / 0.14) * 0.18; // 1.0 → 0.82
  } else {
    matrixScale = 0.82 - ((p - 0.76) / 0.24) * 0.52; // 0.82 → 0.30
  }

  // Convergence factor
  const rawConverge = Math.min(1, Math.max(0, (p - 0.74) / 0.16));
  const convergeFactor = rawConverge * rawConverge * (3 - 2 * rawConverge);

  // Grid & logo opacity
  const gridOpacity = p > 0.84 ? Math.max(0, 1 - (p - 0.84) / 0.08) : 1;
  const logoOpacity = p > 0.82 ? Math.min(1, (p - 0.82) / 0.13) : 0;
  const logoScale = p > 0.82 ? 0.70 + Math.min(0.30, ((p - 0.82) / 0.18) * 0.30) : 0.70;
  const logoGlow = p > 0.76 ? Math.min(1, (p - 0.76) / 0.16) : 0;

  // Sound cues
  const lastSoundRef = useRef<number>(-1);
  useEffect(() => {
    let wave = 0;
    if (p > 0.80) wave = 4;
    else if (p > 0.55) wave = 3;
    else if (p > 0.30) wave = 2;
    else if (p > 0.08) wave = 1;
    if (wave !== lastSoundRef.current) {
      if (lastSoundRef.current !== -1) {
        if (wave === 4) soundFx.playConvergenceHarmonic();
        else soundFx.playWhoosh(0.85 + wave * 0.18);
      }
      lastSoundRef.current = wave;
    }
  }, [p]);

  const handleToggleMute = () => setIsMuted(soundFx.toggleMute());

  const stageLabel = useMemo(() => {
    if (p < 0.10) return { title: 'IDEAJAM', hint: 'Scroll to reveal the full innovation matrix' };
    if (p < 0.35) return { title: 'Ideas Arriving', hint: 'Watch glimpses fly in from every direction' };
    if (p < 0.62) return { title: 'Matrix Assembling', hint: 'Every student idea joins the mosaic' };
    if (p < 0.78) return { title: 'Full Mosaic', hint: 'Scroll to see them all converge' };
    return { title: 'Singularity', hint: 'All glimpses converge into IDEAJAM' };
  }, [p]);

  return (
    <div
      id="glimpse-intro-section"
      ref={containerRef}
      className="relative w-full h-[500vh] bg-[#010904]"
    >
      {/* Sticky Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-radial-darkest-green select-none">

        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-[800px] h-[800px] bg-teal-500/8 rounded-full blur-[200px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-emerald-600/8 rounded-full blur-[180px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#010904_92%)] opacity-90" />
        </div>

        {/* Top Bar */}
        <header className="absolute top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between pointer-events-auto">
          <div onClick={onEnterPlatform} className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/50 flex items-center justify-center shadow-lg shadow-teal-950/60 group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-teal-300 font-mono-tech text-sm">!</span>
            </div>
            <span className="font-syne font-bold text-sm tracking-wide text-gray-400 group-hover:text-teal-300 transition-colors">
              SVIET IDEAJAM
            </span>
          </div>
          <button
            onClick={handleToggleMute}
            className={`p-2.5 rounded-full transition-all cursor-pointer border ${!isMuted
                ? 'bg-teal-500/20 text-teal-300 border-teal-500/60 shadow-lg shadow-teal-500/20'
                : 'bg-[#02140a]/80 text-teal-400/50 border-teal-950/60 hover:text-teal-300'
              }`}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </header>

        {/* Main Stage */}
        <div className="relative w-full h-full flex items-center justify-center">

          {/* Singularity glow */}
          {rawConverge > 0 && (
            <div
              style={{ opacity: logoGlow * 0.85, transform: `scale(${1 + rawConverge * 2.8})` }}
              className="absolute w-60 h-60 rounded-full bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500 blur-3xl pointer-events-none"
            />
          )}

          {/* ─── TILE MATRIX ──────────────────────────────────────────────── */}
          <div
            style={{
              transform: `translate3d(0,0,0) scale3d(${matrixScale},${matrixScale},1)`,
              opacity: gridOpacity,
              willChange: 'transform, opacity',
              display: gridOpacity <= 0.005 ? 'none' : 'flex',
            }}
            className="absolute items-center justify-center pointer-events-auto"
          >
            <div className="grid grid-cols-7 gap-3.5 p-6 w-[1800px] h-[1100px] items-center justify-center">
              {tiles.map((glimpse, idx) => {
                const meta = tileMeta[idx];
                const { col, row, entryOrder, entryDir } = meta;

                // ─── Per-tile entry progress ──────────────────────────────
                let eased: number;
                if (entryOrder < PRE_SEATED_COUNT) {
                  eased = 1; // pre-seated, fully visible at p=0
                } else {
                  const enterIdx = entryOrder - PRE_SEATED_COUNT;
                  const tileStartPhase = (enterIdx / (ENTERING_TILES - 1)) * SPREAD;
                  const tileLocalP = Math.min(1, Math.max(0, (entryPhase - tileStartPhase) / TILE_WINDOW));
                  eased = easeOut(tileLocalP);
                }

                if (eased <= 0.005) {
                  return (
                    <div key={glimpse.id} className="aspect-[4/3] w-full pointer-events-none opacity-0" />
                  );
                }

                // Entry fly-in translation from off-screen
                const { tx: startTx, ty: startTy } = getEntryOffset(entryDir);
                const entryTx = startTx * (1 - eased);
                const entryTy = startTy * (1 - eased);
                const entryScaleFactor = 0.40 + eased * 0.60;

                // Convergence pull toward center
                const convTx = (3 - col) * 240 * convergeFactor;
                const convTy = (2 - row) * 185 * convergeFactor;
                const convRotZ = (col - 3) * 14 * convergeFactor;
                const convScale = 1 - convergeFactor * 0.72;

                const isCenterHero = col === 3 && row === 2;

                return (
                  <div
                    key={glimpse.id}
                    onClick={() => { soundFx.playChime(600); onSelectGlimpse(glimpse); }}
                    style={{
                      transform: `translate3d(${entryTx + convTx}px, ${entryTy + convTy}px, 0) rotate(${convRotZ}deg) scale(${entryScaleFactor * convScale})`,
                      opacity: eased,
                      willChange: 'transform, opacity',
                    }}
                    className={`relative group rounded-xl overflow-hidden cursor-pointer shadow-2xl aspect-[4/3] bg-[#02140a] border ${isCenterHero
                        ? 'border-teal-400 ring-4 ring-teal-500/40 z-20 shadow-teal-500/40'
                        : 'border-teal-950/70 hover:border-teal-400'
                      }`}
                  >
                    <img
                      src={glimpse.url}
                      alt={glimpse.title}
                      loading={entryOrder < PRE_SEATED_COUNT ? 'eager' : 'lazy'}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter brightness-90 group-hover:brightness-110 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-[#010904]/20 group-hover:bg-transparent transition-colors duration-200 pointer-events-none" />


                  </div>
                );
              })}
            </div>
          </div>

          {/* ─── LOGO FINALE ─────────────────────────────────────────────── */}
          <div
            style={{
              opacity: logoOpacity,
              transform: `translate3d(0,0,0) scale3d(${logoScale},${logoScale},1)`,
              willChange: 'transform, opacity',
              display: logoOpacity <= 0.005 ? 'none' : 'flex',
            }}
            className="absolute z-30 flex-col items-center justify-center text-center pointer-events-auto px-4 max-w-4xl"
          >
            <div
              className="relative group cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              onClick={onEnterPlatform}
            >
              <div className="absolute -inset-12 rounded-[40px] bg-gradient-to-r from-teal-600/30 via-emerald-500/35 to-teal-400/30 blur-3xl pointer-events-none animate-pulse" />
              <IdeaJamLogo variant="card" size="lg" showSubtitle={true} />
            </div>

            <div className="mt-8 sm:mt-10 flex items-center justify-center">
              <button
                onClick={onEnterPlatform}
                className="group px-8 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-500 hover:from-teal-400 hover:to-emerald-300 text-black font-extrabold text-sm sm:text-base flex items-center gap-2.5 shadow-2xl shadow-teal-500/50 hover:shadow-teal-400/70 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Enter The Jam Board</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom HUD */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 pointer-events-none max-w-sm w-full px-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-300/80 bg-[#02140a]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-teal-900/60 shadow-lg select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />
            <span>{stageLabel.title}</span>
            <span className="text-gray-600">•</span>
            <span className="text-gray-400">{Math.round(p * 100)}%</span>
          </div>

          {p < 0.80 && (
            <div className="flex items-center gap-1.5 text-[11px] text-gray-500 mt-0.5">
              <span>{stageLabel.hint}</span>
              <ChevronDown className="w-3 h-3 text-teal-500 animate-bounce" />
            </div>
          )}

          <div className="w-48 bg-[#02140a] rounded-full h-0.5 overflow-hidden border border-teal-950/40 mt-1">
            <div
              style={{ width: `${Math.round(p * 100)}%` }}
              className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 shadow-[0_0_8px_#0c7d75]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
