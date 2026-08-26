import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Layers, 
  Shuffle, 
  Plus, 
  X, 
  Cpu, 
  Palette, 
  Check, 
  Copy, 
  Zap 
} from 'lucide-react';
import { Glimpse, IdeaItem, SynthesizedSparkBlueprint } from '../types';
import { GLIMPSES, generateIdeaFusion } from '../data/glimpses';
import { soundFx } from '../utils/audio';

interface IdeaFusionStudioProps {
  initialGlimpses?: Glimpse[];
  onPublishSpark: (newIdea: IdeaItem) => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'info' | 'spark') => void;
}

export const IdeaFusionStudio: React.FC<IdeaFusionStudioProps> = ({
  initialGlimpses = [],
  onPublishSpark,
  onShowToast
}) => {
  // Selected glimpses for synthesis (up to 3)
  const [selectedGlimpses, setSelectedGlimpses] = useState<Glimpse[]>(
    initialGlimpses.length > 0 ? initialGlimpses : [GLIMPSES[0], GLIMPSES[9]]
  );

  const [customAngle, setCustomAngle] = useState('');
  const [targetCategory, setTargetCategory] = useState('Art & Tech');
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [blueprint, setBlueprint] = useState<SynthesizedSparkBlueprint | null>(() => 
    generateIdeaFusion([GLIMPSES[0], GLIMPSES[9]])
  );

  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  // Add / replace a glimpse in the fusion rack
  const handleSelectGlimpseForSlot = (glimpse: Glimpse, slotIndex: number) => {
    soundFx.playChime(600 + slotIndex * 100);
    const updated = [...selectedGlimpses];
    updated[slotIndex] = glimpse;
    setSelectedGlimpses(updated);
  };

  const handleAddSlot = () => {
    if (selectedGlimpses.length >= 3) return;
    const nextGlimpse = GLIMPSES.find(g => !selectedGlimpses.some(sg => sg.id === g.id)) || GLIMPSES[3];
    setSelectedGlimpses([...selectedGlimpses, nextGlimpse]);
    soundFx.playChime(750);
  };

  const handleRemoveSlot = (index: number) => {
    if (selectedGlimpses.length <= 1) return;
    const updated = selectedGlimpses.filter((_, i) => i !== index);
    setSelectedGlimpses(updated);
    soundFx.playWhoosh(1.2);
  };

  const handleRandomizeGlimpses = () => {
    soundFx.playWhoosh(1.5);
    const shuffled = [...GLIMPSES].sort(() => 0.5 - Math.random());
    setSelectedGlimpses(shuffled.slice(0, 2));
    onShowToast('Randomized Fusion Pair', 'Loaded 2 fresh contrasting visual glimpses', 'info');
  };

  // Run Neural Synthesis
  const handleTriggerSynthesis = () => {
    setIsSynthesizing(true);
    soundFx.playFusionExplosion();

    setTimeout(() => {
      const generated = generateIdeaFusion(selectedGlimpses, customAngle);
      setBlueprint(generated);
      setIsSynthesizing(false);
      onShowToast('Neural Fusion Complete!', `Synthesized "${generated.title}" from ${selectedGlimpses.length} glimpses.`, 'spark');
    }, 850);
  };

  // Publish to showcase
  const handlePublishToJam = () => {
    if (!blueprint) return;
    soundFx.playConvergenceHarmonic();

    const newIdea: IdeaItem = {
      id: `fusion-${Date.now()}`,
      title: blueprint.title,
      tagline: blueprint.tagline,
      author: 'You (Fusion Architect)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      category: targetCategory,
      tags: blueprint.techKeywords,
      votes: 1,
      hasVoted: true,
      coverImage: blueprint.coverGlimpse.url,
      createdAt: 'Just now',
      glimpsesCount: blueprint.sourceGlimpses.length,
      sourceGlimpseIds: blueprint.sourceGlimpses.map(g => g.id),
      specs: {
        techStack: blueprint.techKeywords.join(', '),
        targetAudience: blueprint.targetAudience,
        designVibe: blueprint.designVibe
      },
      remixCount: 0
    };

    onPublishSpark(newIdea);
    onShowToast('Spark Published!', `"${blueprint.title}" is now live in the Jam Showcase!`, 'success');
  };

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    soundFx.playChime(880);
    onShowToast('Color Copied', `${hex} copied to clipboard`);
    setTimeout(() => setCopiedColor(null), 1800);
  };

  const handleCopyBlueprintText = () => {
    if (!blueprint) return;
    const text = `💡 ${blueprint.title}\n${blueprint.tagline}\n\n🔍 Problem: ${blueprint.problemStatement}\n⚡ Solution: ${blueprint.solutionArchitecture}\n🎨 Vibe: ${blueprint.designVibe}\n🏷️ Tags: ${blueprint.techKeywords.join(', ')}\n🎯 Audience: ${blueprint.targetAudience}\n✨ Palette: ${blueprint.palette.join(', ')}`;
    navigator.clipboard.writeText(text);
    soundFx.playChime(700);
    onShowToast('Blueprint Copied', 'Full Markdown summary copied to clipboard', 'success');
  };

  return (
    <div className="w-full max-w-6xl mx-auto py-4 sm:py-6">
      
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-[#02140a] border border-orange-950/60 p-6 rounded-3xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono-tech uppercase font-bold tracking-wider mb-2">
            <Cpu className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
            <span>Neural Idea Synthesizer</span>
          </div>
          <h2 className="font-syne text-2xl sm:text-4xl font-black text-white tracking-tight">
            Glimpse Fusion Studio
          </h2>
          <p className="text-xs sm:text-sm text-orange-100/70 mt-1 max-w-xl">
            Select 2 or 3 visual glimpses from the matrix. The neural fusion engine analyzes their geometry, mood, and color harmonies to generate cohesive innovation blueprints.
          </p>
        </div>

        <button
          onClick={handleRandomizeGlimpses}
          className="self-start sm:self-center flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#031f10] hover:bg-[#042d17] text-orange-300 border border-orange-900/50 text-xs font-bold transition-all shadow-md cursor-pointer"
        >
          <Shuffle className="w-4 h-4 text-orange-400" />
          <span>Shuffle Glimpses</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: GLIMPSE RACK & CONTROLS */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Active Glimpse Rack */}
          <div className="bg-[#02140a] border border-orange-950/60 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono-tech uppercase font-bold text-orange-300 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-orange-400" />
                <span>Selected Fusion Glimpses ({selectedGlimpses.length}/3)</span>
              </span>

              {selectedGlimpses.length < 3 && (
                <button
                  onClick={handleAddSlot}
                  className="flex items-center gap-1 text-[11px] font-mono-tech text-orange-400 hover:text-white bg-[#031d10] px-2.5 py-1 rounded-lg border border-orange-950 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add 3rd</span>
                </button>
              )}
            </div>

            {/* Glimpse Slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {selectedGlimpses.map((glimpse, idx) => (
                <div 
                  key={`${glimpse.id}-${idx}`}
                  className="relative group flex items-center gap-3 p-2.5 rounded-xl bg-black/40 border border-orange-950/60 hover:border-orange-500/50 transition-all"
                >
                  {/* Thumbnail */}
                  <img
                    src={glimpse.url}
                    alt={glimpse.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover border border-orange-900/40 shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono-tech uppercase px-1.5 py-0.5 rounded bg-orange-950/80 text-orange-400 border border-orange-800/50">
                        Slot {idx + 1}
                      </span>
                      <span className="text-[10px] text-orange-400/60 uppercase truncate">
                        {glimpse.category}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-white truncate mt-1">{glimpse.title}</div>
                    <div className="text-[10px] text-orange-300/70 font-mono-tech truncate">{glimpse.mood || 'Visual Fragment'}</div>
                  </div>

                  {/* Remove Button */}
                  {selectedGlimpses.length > 1 && (
                    <button
                      onClick={() => handleRemoveSlot(idx)}
                      className="p-1.5 rounded-lg text-orange-400/60 hover:text-red-400 hover:bg-red-950/30 transition-colors cursor-pointer"
                      title="Remove glimpse"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Picker */}
            <div className="mt-4 pt-4 border-t border-orange-950/60">
              <span className="text-[11px] font-mono-tech uppercase text-orange-400/80 mb-2 block font-semibold">
                Quick-Swap Matrix Glimpse:
              </span>
              <div className="grid grid-cols-6 gap-2 max-h-28 overflow-y-auto p-1.5 bg-black/40 rounded-xl border border-orange-950">
                {GLIMPSES.map((g) => {
                  const isSelected = selectedGlimpses.some(sg => sg.id === g.id);
                  return (
                    <button
                      key={g.id}
                      onClick={() => {
                        if (isSelected) return;
                        handleSelectGlimpseForSlot(g, 0);
                      }}
                      className={`relative aspect-[4/3] rounded-md overflow-hidden cursor-pointer border transition-all ${
                        isSelected 
                          ? 'border-orange-400 ring-2 ring-orange-500/50 opacity-40' 
                          : 'border-orange-950/50 hover:border-orange-400 hover:scale-105'
                      }`}
                      title={g.title}
                    >
                      <img src={g.url} alt={g.title} className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Fusion Parameters */}
          <div className="bg-[#02140a] border border-orange-950/60 rounded-2xl p-5 shadow-xl space-y-4">
            <div>
              <label className="block text-xs font-mono-tech uppercase font-bold text-orange-300 mb-1.5">
                Target Creative Category
              </label>
              <select
                value={targetCategory}
                onChange={(e) => setTargetCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-orange-950/60 text-xs text-white focus:outline-none focus:border-orange-400"
              >
                <option value="Art & Tech">Art & Tech</option>
                <option value="Architecture">Architecture</option>
                <option value="Industrial Design">Industrial Design</option>
                <option value="Urban Future">Urban Future</option>
                <option value="Cinema Tech">Cinema Tech</option>
                <option value="Robotics">Robotics</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase font-bold text-orange-300 mb-1.5">
                Custom Brainstorm Direction (Optional)
              </label>
              <input
                type="text"
                value={customAngle}
                onChange={(e) => setCustomAngle(e.target.value)}
                placeholder="e.g. Holographic tactile synthesizer..."
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-orange-950/60 text-xs text-white placeholder-orange-500/40 focus:outline-none focus:border-orange-400"
              />
            </div>

            {/* Synthesize CTA */}
            <button
              onClick={handleTriggerSynthesis}
              disabled={isSynthesizing}
              className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2.5 transition-all shadow-xl cursor-pointer ${
                isSynthesizing
                  ? 'bg-orange-600 text-white animate-pulse'
                  : 'bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 hover:from-orange-400 text-black shadow-orange-500/30 transform hover:-translate-y-0.5'
              }`}
            >
              <Sparkles className={`w-4 h-4 ${isSynthesizing ? 'animate-spin' : ''}`} />
              <span>{isSynthesizing ? 'Synthesizing Neural Fusion...' : 'Trigger Neural Idea Fusion'}</span>
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: SYNTHESIZED BLUEPRINT */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {blueprint && (
              <motion.div
                key={blueprint.title}
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="bg-gradient-to-b from-[#02180e] via-[#02120a] to-[#010904] border border-orange-600/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
              >
                {/* Top Rim */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500" />
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl" />

                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-orange-950/60">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono-tech uppercase font-bold bg-orange-950/80 text-orange-300 border border-orange-600/40">
                      {targetCategory}
                    </span>
                    <span className="text-xs text-orange-400 font-mono-tech">
                      Fused {blueprint.sourceGlimpses.length} Glimpses
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopyBlueprintText}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#02140a] hover:bg-[#032213] text-orange-300 text-xs font-bold border border-orange-950/60 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copy Blueprint</span>
                    </button>

                    <button
                      onClick={handlePublishToJam}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-black text-xs font-extrabold shadow-md shadow-orange-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 fill-black" />
                      <span>Publish Spark</span>
                    </button>
                  </div>
                </div>

                {/* Visual Composite Moodstrip */}
                <div className="my-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5 rounded-2xl overflow-hidden p-1.5 bg-black/40 border border-orange-950/60">
                  {blueprint.sourceGlimpses.map((glimpse, i) => (
                    <div key={glimpse.id} className="relative h-28 sm:h-36 rounded-xl overflow-hidden group">
                      <img
                        src={glimpse.url}
                        alt={glimpse.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-2 flex flex-col justify-end">
                        <span className="text-[10px] font-bold text-white truncate">{glimpse.title}</span>
                        <span className="text-[8px] text-orange-400 font-mono-tech uppercase">Glimpse #{i + 1}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Concept Title & Tagline */}
                <div className="space-y-2">
                  <h3 className="font-syne text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {blueprint.title}
                  </h3>
                  <p className="text-sm text-orange-100/90 leading-relaxed font-medium">
                    {blueprint.tagline}
                  </p>
                </div>

                {/* Problem vs Solution Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-black/30 border border-orange-950">
                    <div className="text-[11px] font-mono-tech uppercase font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>The Creative Gap</span>
                    </div>
                    <p className="text-xs text-orange-100/80 leading-relaxed">
                      {blueprint.problemStatement}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/30 border border-orange-950">
                    <div className="text-[11px] font-mono-tech uppercase font-bold text-orange-400 mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                      <span>Synthesis Breakthrough</span>
                    </div>
                    <p className="text-xs text-orange-100/80 leading-relaxed">
                      {blueprint.solutionArchitecture}
                    </p>
                  </div>
                </div>

                {/* Extracted 5-Color Harmonic Palette */}
                <div className="mt-6 p-4 rounded-xl bg-black/30 border border-orange-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono-tech uppercase font-bold text-orange-300 flex items-center gap-1.5 mb-1">
                      <Palette className="w-3.5 h-3.5 text-orange-400" />
                      <span>Harmonized Color Palette</span>
                    </span>
                    <span className="text-[11px] text-orange-400/60">
                      Click any swatch to copy HEX code
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {blueprint.palette.map((color) => (
                      <button
                        key={color}
                        onClick={() => handleCopyColor(color)}
                        className="group relative w-8 h-8 rounded-lg border border-white/20 hover:scale-110 transition-transform shadow-md cursor-pointer flex items-center justify-center"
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

                {/* Tags & Metadata */}
                <div className="mt-6 pt-5 border-t border-orange-950/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {blueprint.techKeywords.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#02140a] border border-orange-950 text-orange-300 font-mono-tech text-[10px]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="text-[11px] font-mono-tech text-orange-400/80">
                    Design Vibe: <span className="text-white font-bold">{blueprint.designVibe}</span>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
};
