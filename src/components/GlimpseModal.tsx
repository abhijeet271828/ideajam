import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, User, Tag, ExternalLink, Check, Palette, Eye } from 'lucide-react';
import { Glimpse } from '../types';
import { GLIMPSES } from '../data/glimpses';
import { soundFx } from '../utils/audio';

interface GlimpseModalProps {
  glimpse: Glimpse | null;
  onClose: () => void;
  onUseInIdea?: (glimpse: Glimpse) => void;
  onOpenGlimpse?: (glimpse: Glimpse) => void;
  onShowToast?: (title: string, desc?: string, type?: 'success' | 'info' | 'spark') => void;
}

export const GlimpseModal: React.FC<GlimpseModalProps> = ({
  glimpse,
  onClose,
  onUseInIdea,
  onOpenGlimpse,
  onShowToast
}) => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!glimpse) return null;

  // Find related glimpses (same category or nearby)
  const relatedGlimpses = GLIMPSES.filter(
    (g) => g.id !== glimpse.id && (g.category === glimpse.category || Math.random() > 0.6)
  ).slice(0, 4);

  const palette = glimpse.palette || [glimpse.color || '#ff7a1a', '#f97316', '#032213', '#ffedd5', '#010a05'];

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    soundFx.playChime(850);
    if (onShowToast) {
      onShowToast('Color Swatch Copied', `${hex} copied to clipboard`);
    }
    setTimeout(() => setCopiedColor(null), 1800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 320 }}
          className="relative w-full max-w-5xl max-h-[92vh] bg-[#02140b] border border-orange-600/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row z-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 hover:bg-black/95 text-orange-300 hover:text-white border border-orange-900/40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* LEFT / TOP: High-Res Image Showcase with Hover Zoom */}
          <div 
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            className="md:w-3/5 bg-black flex items-center justify-center relative min-h-[300px] sm:min-h-[420px] overflow-hidden group cursor-zoom-in"
          >
            <img
              src={glimpse.url}
              alt={glimpse.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover max-h-[60vh] md:max-h-[85vh] transition-transform duration-700 ease-out ${
                isZoomed ? 'scale-125' : 'scale-100'
              }`}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#02140b] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#02140b] opacity-80 pointer-events-none" />

            {/* Magnifier indicator */}
            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-orange-300 font-mono-tech border border-orange-900/40 flex items-center gap-1.5 pointer-events-none">
              <Eye className="w-3 h-3 text-orange-400" />
              <span>Hover image to inspect micro-detail</span>
            </div>
          </div>

          {/* RIGHT / BOTTOM: Glimpse Metadata & Inspiration */}
          <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-[#02140b]">
            <div>
              {/* Category & Status */}
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono-tech uppercase font-bold tracking-wider bg-orange-950/80 text-orange-300 border border-orange-700/50">
                  {glimpse.category}
                </span>
                <span className="text-xs text-orange-400/80 font-mono-tech">Tile #{glimpse.id.slice(-4)}</span>
              </div>

              {/* Title & Description */}
              <h2 className="font-syne text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {glimpse.title}
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-orange-100/80 leading-relaxed">
                {glimpse.description || 'A visual fragment captured in high-frequency detail, designed to inspire creative synthesis in the IdeaJam mosaic.'}
              </p>

              {/* Mood & Keywords */}
              {glimpse.mood && (
                <div className="mt-4 p-3 rounded-xl bg-black/30 border border-orange-950">
                  <div className="text-[10px] font-mono-tech uppercase text-orange-400 font-bold mb-1">
                    Atmospheric Mood:
                  </div>
                  <div className="text-xs text-white font-medium">{glimpse.mood}</div>
                </div>
              )}

              {/* 5-Color Harmonic Swatches */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase text-orange-300/80 font-semibold mb-2">
                  <span className="flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5 text-orange-400" />
                    <span>Extracted Color Palette</span>
                  </span>
                  <span className="text-[10px] text-orange-400/60">Click to copy</span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {palette.map((color) => (
                    <button
                      key={color}
                      onClick={() => handleCopyColor(color)}
                      className="group relative h-9 rounded-lg border border-white/20 hover:scale-105 transition-transform shadow-md cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: color }}
                      title={`Copy ${color}`}
                    >
                      {copiedColor === color ? (
                        <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                      ) : null}
                    </button>
                  ))}
                </div>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-4 border-t border-orange-950/60 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-orange-950/60 border border-orange-800/40 flex items-center justify-center text-orange-300">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-orange-400 font-mono-tech uppercase font-bold">Visual Author</div>
                  <div className="text-xs font-bold text-white">{glimpse.creator}</div>
                </div>
              </div>

              {/* Related Similar Glimpses */}
              {relatedGlimpses.length > 0 && (
                <div className="mt-5 pt-4 border-t border-orange-950/60">
                  <span className="text-[10px] font-mono-tech uppercase text-orange-400/80 font-bold block mb-2">
                    Related Glimpses:
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {relatedGlimpses.map((rg) => (
                      <button
                        key={rg.id}
                        onClick={() => {
                          if (onOpenGlimpse) onOpenGlimpse(rg);
                        }}
                        className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-orange-950/60 hover:border-orange-400 transition-all cursor-pointer"
                        title={rg.title}
                      >
                        <img src={rg.url} alt={rg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Actions */}
            <div className="mt-6 pt-4 border-t border-orange-950/60 flex flex-col gap-2.5">
              {onUseInIdea && (
                <button
                  onClick={() => {
                    soundFx.playChime(700);
                    onUseInIdea(glimpse);
                    onClose();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 hover:from-orange-400 hover:to-amber-300 text-black font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-950/60 transition-all cursor-pointer transform hover:-translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Synthesize in Fusion Studio</span>
                </button>
              )}

              <a
                href={glimpse.url}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2 px-4 rounded-xl bg-[#010a05] hover:bg-[#031d10] text-orange-300 border border-orange-900/40 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Full Resolution Asset</span>
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
