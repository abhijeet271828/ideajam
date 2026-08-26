import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  Flame, 
  Plus, 
  ArrowUpRight, 
  ThumbsUp, 
  Grid, 
  Eye, 
  Clock, 
  Zap, 
  Users, 
  X, 
  Share2, 
  ChevronRight, 
  RotateCcw, 
  Radio, 
  Cpu, 
  GitFork, 
  Timer, 
  Shuffle 
} from 'lucide-react';
import { Glimpse, IdeaItem, LiveReaction } from '../types';
import { GLIMPSES, SAMPLE_IDEAS, JAM_PROMPTS } from '../data/glimpses';
import { soundFx } from '../utils/audio';
import { IdeaFusionStudio } from './IdeaFusionStudio';
import { IdeaJamLogo } from './IdeaJamLogo';

interface MainPlatformProps {
  onSelectGlimpse: (glimpse: Glimpse) => void;
  onReplayIntro: () => void;
  preselectedGlimpseForIdea?: Glimpse | null;
  onClearPreselectedGlimpse?: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'info' | 'spark') => void;
}

export const MainPlatform: React.FC<MainPlatformProps> = ({
  onSelectGlimpse,
  onReplayIntro,
  preselectedGlimpseForIdea,
  onClearPreselectedGlimpse,
  onShowToast
}) => {
  const [ideas, setIdeas] = useState<IdeaItem[]>(SAMPLE_IDEAS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sortFilter, setSortFilter] = useState<'trending' | 'votes' | 'recent'>('trending');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'ideas' | 'fusion' | 'jamRoom' | 'gallery'>('ideas');
  
  // Ambient Soundscape audio state
  const [isAmbientAudioOn, setIsAmbientAudioOn] = useState(false);

  // Live collaborative participants & reactions
  const [liveJammersCount, setLiveJammersCount] = useState(48);
  const [liveReactions, setLiveReactions] = useState<LiveReaction[]>([]);

  // Prompt roulette & sprint timer state
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [isPromptSpinning, setIsPromptSpinning] = useState(false);
  const [sprintTimeLeft, setSprintTimeLeft] = useState<number | null>(null);
  const [isSprintActive, setIsSprintActive] = useState(false);
  const [quickSprintDraft, setQuickSprintDraft] = useState('');

  // Selected Idea for Detail Modal
  const [selectedIdeaDetail, setSelectedIdeaDetail] = useState<IdeaItem | null>(null);

  // Submit Modal state
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTagline, setNewTagline] = useState('');
  const [newCategory, setNewCategory] = useState('Art & Tech');
  const [newTags, setNewTags] = useState('Generative AI, Creative Tech');
  const [selectedCover, setSelectedCover] = useState<string>(
    preselectedGlimpseForIdea ? preselectedGlimpseForIdea.url : GLIMPSES[0].url
  );

  // Gallery filter
  const [galleryFilter, setGalleryFilter] = useState<string>('all');

  // Glimpse forwarded to IdeaFusionStudio
  const [studioInitialGlimpses, setStudioInitialGlimpses] = useState<Glimpse[]>([]);

  // If a glimpse was selected to synthesize, auto-switch to fusion studio
  useEffect(() => {
    if (preselectedGlimpseForIdea) {
      setStudioInitialGlimpses([preselectedGlimpseForIdea, GLIMPSES[2]]);
      setActiveTab('fusion');
      if (onClearPreselectedGlimpse) onClearPreselectedGlimpse();
    }
  }, [preselectedGlimpseForIdea]);

  // Live Jammers small organic jitter
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveJammersCount(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 9000);
    return () => clearInterval(interval);
  }, []);

  // 3-Minute Rapid Sprint Timer loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSprintActive && sprintTimeLeft !== null && sprintTimeLeft > 0) {
      timer = setInterval(() => {
        setSprintTimeLeft(prev => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else if (sprintTimeLeft === 0 && isSprintActive) {
      setIsSprintActive(false);
      soundFx.playConvergenceHarmonic();
      onShowToast('Sprint Complete!', 'Time is up! Turn your draft into a live IdeaJam spark.', 'spark');
    }
    return () => clearInterval(timer);
  }, [isSprintActive, sprintTimeLeft]);

  const categories = ['All', 'Art & Tech', 'Architecture', 'Industrial Design', 'Urban Future', 'Cinema Tech', 'Robotics'];

  // Filter ideas
  const filteredIdeas = ideas
    .filter((idea) => {
      const matchesCategory = activeCategory === 'All' || idea.category.toLowerCase() === activeCategory.toLowerCase();
      const matchesSearch = 
        idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        idea.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        idea.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortFilter === 'votes') return b.votes - a.votes;
      if (sortFilter === 'recent') return 0;
      return b.votes + (b.remixCount || 0) * 5 - (a.votes + (a.remixCount || 0) * 5);
    });

  // Filter glimpses for gallery tab
  const filteredGlimpses = GLIMPSES.filter((g) => {
    if (galleryFilter === 'all') return true;
    return g.category === galleryFilter;
  });

  // Handle Idea Voting
  const handleVote = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundFx.playUpvoteSound();
    
    setIdeas((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const hasVoted = item.hasVoted;
          const nextVoted = !hasVoted;
          if (nextVoted) {
            onShowToast('Spark Upvoted!', `You supported "${item.title}"`, 'spark');
          }
          return {
            ...item,
            votes: nextVoted ? item.votes + 1 : item.votes - 1,
            hasVoted: nextVoted,
          };
        }
        return item;
      })
    );
  };

  // Fork and Remix an Idea in Fusion Studio
  const handleRemixIdea = (idea: IdeaItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundFx.playChime(750);
    const sourceGlimpses = GLIMPSES.filter(g => idea.sourceGlimpseIds?.includes(g.id));
    setStudioInitialGlimpses(sourceGlimpses.length > 0 ? sourceGlimpses : [GLIMPSES[0], GLIMPSES[1]]);
    setActiveTab('fusion');
    onShowToast('Forking Spark...', `Loaded "${idea.title}" into Studio for remixing`, 'info');
  };

  // Roll prompt roulette
  const spinPrompt = () => {
    setIsPromptSpinning(true);
    soundFx.playWhoosh(1.4);
    setTimeout(() => {
      setCurrentPromptIndex((prev) => (prev + 1) % JAM_PROMPTS.length);
      setIsPromptSpinning(false);
      soundFx.playChime(650);
    }, 350);
  };

  // Start 3-minute sprint
  const startSprint = () => {
    setSprintTimeLeft(180);
    setIsSprintActive(true);
    soundFx.playChime(800);
    onShowToast('3-Min Sprint Started', 'Focus! Jot your initial conceptual breakthrough.', 'info');
  };

  // Spawn live collaborative floating reaction emoji
  const triggerLiveReaction = (emoji: string) => {
    soundFx.playChime(900);
    const newReaction: LiveReaction = {
      id: `reaction-${Date.now()}-${Math.random()}`,
      emoji,
      x: 15 + Math.random() * 70,
      y: 80,
    };

    setLiveReactions((prev) => [...prev, newReaction]);

    setTimeout(() => {
      setLiveReactions((prev) => prev.filter((r) => r.id !== newReaction.id));
    }, 2400);
  };

  // Toggle ambient flow soundscape
  const handleToggleAmbient = () => {
    const newState = soundFx.toggleAmbientSoundscape();
    setIsAmbientAudioOn(newState);
    if (newState) {
      onShowToast('Flow Soundscape Active', 'Generative ambient chord drone playing', 'info');
    } else {
      onShowToast('Flow Soundscape Paused', 'Ambient audio silenced');
    }
  };

  // Create new Idea submission
  const handleCreateIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    soundFx.playConvergenceHarmonic();
    const newIdea: IdeaItem = {
      id: `idea-${Date.now()}`,
      title: newTitle.trim(),
      tagline: newTagline.trim() || 'A newly synthesized concept born inside IdeaJam.',
      author: 'You (Creator)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      category: newCategory,
      tags: newTags.split(',').map(t => t.trim()).filter(Boolean),
      votes: 1,
      hasVoted: true,
      coverImage: selectedCover,
      createdAt: 'Just now',
      glimpsesCount: 1,
      remixCount: 0
    };

    setIdeas([newIdea, ...ideas]);
    setIsSubmitModalOpen(false);
    setNewTitle('');
    setNewTagline('');
    setActiveTab('ideas');
    onShowToast('Spark Published!', `"${newIdea.title}" launched to Jam Showcase!`, 'success');
  };

  const formatSprintTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div id="ideajam-main-platform" className="relative min-h-screen bg-[#010904] text-[#f2f7f4] pb-24">
      
      {/* FLOATING COLLABORATIVE REACTIONS */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <AnimatePresence>
          {liveReactions.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 1, y: '85vh', x: `${r.x}vw`, scale: 0.6 }}
              animate={{ opacity: 0, y: '20vh', scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
              className="absolute text-3xl select-none filter drop-shadow-[0_0_12px_rgba(255,107,0,0.8)]"
            >
              {r.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* TOP NAVIGATION */}
      <nav className="sticky top-0 z-30 w-full backdrop-blur-xl bg-[#010904]/90 border-b border-orange-950/40 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        
        {/* Brand & Tabs */}
        <div className="flex items-center gap-6">
          <div 
            className="flex items-center gap-2.5 cursor-pointer group" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="Return to visual intro"
          >
            <div className="w-auto h-7 sm:h-8 hover:scale-105 transition-transform">
              <IdeaJamLogo variant="compact" size="sm" showSubtitle={false} />
            </div>
            <span className="hidden lg:inline-block text-[11px] font-semibold text-teal-400/80 uppercase tracking-widest pl-2 border-l border-teal-800/50">
              SVIET Innovation
            </span>
          </div>

          {/* Navigation Tabs */}
          <div className="hidden md:flex items-center gap-1 bg-[#02140a] p-1 rounded-xl border border-orange-950/50">
            <button
              onClick={() => { setActiveTab('ideas'); soundFx.playChime(600); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'ideas' 
                  ? 'bg-orange-500 text-black shadow-md shadow-orange-500/20' 
                  : 'text-orange-200/70 hover:text-white'
              }`}
            >
              Ideas Showcase
            </button>

            <button
              onClick={() => { setActiveTab('fusion'); soundFx.playChime(650); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'fusion' 
                  ? 'bg-orange-500 text-black shadow-md shadow-orange-500/20' 
                  : 'text-orange-200/70 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-orange-400" />
              <span>Fusion Studio</span>
            </button>

            <button
              onClick={() => { setActiveTab('jamRoom'); soundFx.playChime(700); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'jamRoom' 
                  ? 'bg-orange-500 text-black shadow-md shadow-orange-500/20' 
                  : 'text-orange-200/70 hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Prompt Jam</span>
            </button>

            <button
              onClick={() => { setActiveTab('gallery'); soundFx.playChime(750); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'gallery' 
                  ? 'bg-orange-500 text-black shadow-md shadow-orange-500/20' 
                  : 'text-orange-200/70 hover:text-white'
              }`}
            >
              Matrix Gallery ({GLIMPSES.length})
            </button>
          </div>
        </div>

        {/* Right Controls Bar */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          
          {/* Ambient Soundscape Button */}
          <button
            onClick={handleToggleAmbient}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono-tech transition-all cursor-pointer border ${
              isAmbientAudioOn
                ? 'bg-orange-500/20 text-orange-300 border-orange-500/60 shadow-md shadow-orange-500/20'
                : 'bg-[#02140a] text-orange-400/70 border-orange-950/60 hover:text-orange-200'
            }`}
            title={isAmbientAudioOn ? "Pause Ambient Soundscape" : "Play Ambient Soundscape"}
          >
            {isAmbientAudioOn ? (
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-3 bg-orange-400 animate-pulse rounded-full" />
                <span className="w-1.5 h-4 bg-amber-300 animate-pulse rounded-full" />
                <span className="w-1.5 h-2 bg-orange-400 animate-pulse rounded-full" />
                <span className="hidden sm:inline ml-1 font-bold">Soundscape On</span>
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Radio className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Flow Audio</span>
              </span>
            )}
          </button>

          {/* Live Jammers Indicator */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#02140a] border border-orange-950/60 text-xs font-mono-tech text-orange-300">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />
            <Users className="w-3.5 h-3.5 text-orange-400" />
            <span>{liveJammersCount} Jamming</span>
          </div>

          {/* Replay scroll intro */}
          <button
            onClick={onReplayIntro}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#02140a] hover:bg-[#032213] text-orange-300 border border-orange-950/60 text-xs font-semibold transition-colors cursor-pointer"
            title="Replay opening scroll intro"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Intro</span>
          </button>

          {/* Post Spark */}
          <button
            id="main-btn-submit-spark"
            onClick={() => setIsSubmitModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 hover:from-orange-400 hover:to-amber-300 text-black font-extrabold text-xs sm:text-sm shadow-lg shadow-orange-500/30 transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <Plus className="w-4 h-4" />
            <span>Post Spark</span>
          </button>
        </div>
      </nav>

      {/* Mobile Tab Switcher */}
      <div className="md:hidden flex items-center justify-around bg-[#02140a] border-b border-orange-950/50 p-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('ideas')}
          className={`px-3 py-1.5 rounded-lg ${activeTab === 'ideas' ? 'bg-orange-500 text-black' : 'text-orange-300'}`}
        >
          Ideas
        </button>
        <button
          onClick={() => setActiveTab('fusion')}
          className={`px-3 py-1.5 rounded-lg ${activeTab === 'fusion' ? 'bg-orange-500 text-black' : 'text-orange-300'}`}
        >
          Fusion
        </button>
        <button
          onClick={() => setActiveTab('jamRoom')}
          className={`px-3 py-1.5 rounded-lg ${activeTab === 'jamRoom' ? 'bg-orange-500 text-black' : 'text-orange-300'}`}
        >
          Prompt Jam
        </button>
        <button
          onClick={() => setActiveTab('gallery')}
          className={`px-3 py-1.5 rounded-lg ${activeTab === 'gallery' ? 'bg-orange-500 text-black' : 'text-orange-300'}`}
        >
          Gallery
        </button>
      </div>

      {/* LIVE TICKER */}
      <div className="w-full bg-[#02140a]/60 border-b border-orange-950/30 px-4 py-2 text-[11px] font-mono-tech text-orange-200/80 overflow-x-auto whitespace-nowrap flex items-center gap-6">
        <div className="flex items-center gap-1.5 text-orange-400 font-bold uppercase shrink-0">
          <Zap className="w-3 h-3 text-orange-400 animate-pulse" />
          <span>Live Pulse:</span>
        </div>
        <div className="flex items-center gap-8">
          <span>✨ <strong className="text-white">Elena R.</strong> synthesized <em>Bioluminescent Pathways</em></span>
          <span className="text-orange-900">•</span>
          <span>🔥 <strong className="text-white">Kenji S.</strong> forked <em>Haptic Cinema Garments</em> into Studio</span>
          <span className="text-orange-900">•</span>
          <span>⚡ <strong className="text-white">Sora T.</strong> gained +45 upvotes on <em>Zero-Waste Modular Shelter</em></span>
        </div>
      </div>

      {/* HERO BANNER */}
      <header className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-orange-950/40 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-950/60 border border-orange-700/40 text-orange-400 text-xs font-mono-tech uppercase tracking-wider mb-3">
              <Sparkles className="w-3 h-3 text-orange-400" />
              <span>Collective Creative Synthesis</span>
            </div>
            <h1 className="font-syne text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Where Visual Glimpses <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-200">
                Converge Into Movements
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-orange-100/75 max-w-2xl">
              Synthesize visual fragments into bold concepts, remix cross-disciplinary prototypes, and brainstorm live with creative thinkers.
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 bg-[#02140a] border border-orange-950/60 p-4 rounded-2xl">
            <div>
              <div className="font-syne text-xl sm:text-2xl font-bold text-white">108+</div>
              <div className="text-[10px] sm:text-[11px] text-orange-400 font-mono-tech uppercase">Matrix Glimpses</div>
            </div>
            <div>
              <div className="font-syne text-xl sm:text-2xl font-bold text-amber-300">{ideas.length * 480 + 120}</div>
              <div className="text-[10px] sm:text-[11px] text-orange-400 font-mono-tech uppercase">Sparks Fused</div>
            </div>
            <div>
              <div className="font-syne text-xl sm:text-2xl font-bold text-orange-400">{liveJammersCount} Online</div>
              <div className="text-[10px] sm:text-[11px] text-orange-400 font-mono-tech uppercase">Jamming Now</div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT TABS */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 mt-6">
        
        {/* TAB 1: IDEAS SHOWCASE */}
        {activeTab === 'ideas' && (
          <div>
            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setActiveCategory(cat); soundFx.playChime(550); }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-orange-500 text-black shadow-md shadow-orange-500/30'
                        : 'bg-[#02140a] hover:bg-[#032213] text-orange-200/70 border border-orange-950/60'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sorting & Search */}
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="flex items-center gap-1 bg-[#02140a] p-1 rounded-xl border border-orange-950/60 text-xs font-mono-tech">
                  <button
                    onClick={() => setSortFilter('trending')}
                    className={`px-2.5 py-1 rounded-lg cursor-pointer ${sortFilter === 'trending' ? 'bg-orange-500 text-black font-bold' : 'text-orange-400'}`}
                  >
                    Trending
                  </button>
                  <button
                    onClick={() => setSortFilter('votes')}
                    className={`px-2.5 py-1 rounded-lg cursor-pointer ${sortFilter === 'votes' ? 'bg-orange-500 text-black font-bold' : 'text-orange-400'}`}
                  >
                    Top Voted
                  </button>
                  <button
                    onClick={() => setSortFilter('recent')}
                    className={`px-2.5 py-1 rounded-lg cursor-pointer ${sortFilter === 'recent' ? 'bg-orange-500 text-black font-bold' : 'text-orange-400'}`}
                  >
                    Recent
                  </button>
                </div>

                <div className="relative flex-1 md:w-64">
                  <Search className="w-4 h-4 text-orange-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search sparks, tags..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#02140a] border border-orange-950/60 text-xs text-white placeholder-orange-500/50 focus:outline-none focus:border-orange-400 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Ideas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIdeas.map((idea) => (
                <motion.div
                  key={idea.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setSelectedIdeaDetail(idea)}
                  className="group bg-[#02140a] border border-orange-950/60 hover:border-orange-500/60 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-orange-950/40 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    {/* Cover Image */}
                    <div className="relative h-48 w-full overflow-hidden bg-black">
                      <img
                        src={idea.coverImage}
                        alt={idea.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#02140a] via-transparent to-transparent opacity-90" />
                      
                      {/* Category Badge */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-mono-tech uppercase font-bold bg-black/75 backdrop-blur-md text-orange-300 border border-orange-800/50">
                        {idea.category}
                      </span>

                      {/* Glimpses count */}
                      <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-mono-tech bg-orange-950/90 text-orange-400 border border-orange-900/60 flex items-center gap-1">
                        <Grid className="w-2.5 h-2.5" />
                        <span>{idea.glimpsesCount} glimpses</span>
                      </span>
                    </div>

                    {/* Body */}
                    <div className="p-5">
                      <h2 className="font-syne text-xl font-bold text-white group-hover:text-orange-300 transition-colors leading-snug">
                        {idea.title}
                      </h2>
                      <p className="mt-2 text-xs text-orange-100/75 leading-relaxed line-clamp-2">
                        {idea.tagline}
                      </p>

                      {/* Tags */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {idea.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono-tech bg-[#031d10] text-orange-300 border border-orange-950"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Bar */}
                  <div className="p-4 pt-3 border-t border-orange-950/60 flex items-center justify-between bg-[#021008]/40">
                    <div className="flex items-center gap-2">
                      <img
                        src={idea.avatar}
                        alt={idea.author}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full object-cover border border-orange-600/40"
                      />
                      <div>
                        <div className="text-xs font-bold text-orange-100">{idea.author}</div>
                        <div className="text-[10px] text-orange-500/70 font-mono-tech">{idea.createdAt}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Fork & Remix Button */}
                      <button
                        onClick={(e) => handleRemixIdea(idea, e)}
                        className="p-1.5 rounded-lg bg-orange-950/60 hover:bg-orange-900 text-orange-300 border border-orange-800/40 text-xs transition-colors cursor-pointer"
                        title="Fork & Remix in Studio"
                      >
                        <GitFork className="w-3.5 h-3.5" />
                      </button>

                      {/* Upvote Button */}
                      <button
                        onClick={(e) => handleVote(idea.id, e)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          idea.hasVoted
                            ? 'bg-orange-500 text-black shadow-md shadow-orange-500/30'
                            : 'bg-[#02140a] hover:bg-[#032213] text-orange-300 border border-orange-950/60'
                        }`}
                      >
                        <ThumbsUp className={`w-3.5 h-3.5 ${idea.hasVoted ? 'fill-black' : ''}`} />
                        <span>{idea.votes}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: NEURAL IDEA FUSION STUDIO */}
        {activeTab === 'fusion' && (
          <IdeaFusionStudio
            initialGlimpses={studioInitialGlimpses}
            onPublishSpark={(newIdea) => {
              setIdeas([newIdea, ...ideas]);
              setActiveTab('ideas');
            }}
            onShowToast={onShowToast}
          />
        )}

        {/* TAB 3: PROMPT JAM ROOM */}
        {activeTab === 'jamRoom' && (
          <div className="max-w-4xl mx-auto py-6">
            <div className="bg-gradient-to-br from-[#02180e] via-[#02120a] to-[#010904] border border-orange-600/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-orange-950/60">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 font-mono-tech text-xs uppercase font-bold tracking-wider mb-1">
                    <Flame className="w-4 h-4 text-amber-400" />
                    <span>Daily Prompt Roulette & Live Sprint</span>
                  </div>
                  <h3 className="font-syne text-xl sm:text-2xl font-bold text-white">
                    Synchronous Brainstorm Hub
                  </h3>
                </div>

                {/* Live Emoji Reaction Burst buttons */}
                <div className="flex items-center gap-1.5 bg-black/40 p-1.5 rounded-2xl border border-orange-950/60">
                  <span className="text-[10px] font-mono-tech text-orange-400 px-2 uppercase font-bold">React:</span>
                  {['🔥', '⚡', '💡', '🚀', '✨'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => triggerLiveReaction(emoji)}
                      className="p-1.5 hover:scale-125 transition-transform cursor-pointer rounded-lg hover:bg-orange-950 text-base"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Prompt */}
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-xs font-mono-tech uppercase font-bold text-orange-400">
                  Prompt #{currentPromptIndex + 1} of {JAM_PROMPTS.length}
                </span>

                <button
                  onClick={spinPrompt}
                  disabled={isPromptSpinning}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#02140a] text-orange-300 border border-orange-800/40 text-xs font-bold hover:bg-[#032213] cursor-pointer transition-colors"
                >
                  <Shuffle className={`w-3.5 h-3.5 ${isPromptSpinning ? 'animate-spin' : ''}`} />
                  <span>Spin Prompt</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPromptIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="my-4 min-h-[80px]"
                >
                  <h3 className="font-syne text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                    "{JAM_PROMPTS[currentPromptIndex]}"
                  </h3>
                </motion.div>
              </AnimatePresence>

              {/* 3-Minute Rapid Sprint */}
              <div className="mt-8 pt-6 border-t border-orange-950/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-mono-tech uppercase font-bold text-orange-300 block">
                      Rapid Jam Sprint
                    </span>
                    <span className="text-xs text-orange-200/70">
                      Give yourself 3 minutes to draft a radical solution angle.
                    </span>
                  </div>

                  <div>
                    {isSprintActive ? (
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/50 text-amber-300 font-mono-tech text-sm font-bold animate-pulse">
                        <Timer className="w-4 h-4" />
                        <span>Sprint Time: {formatSprintTimer(sprintTimeLeft || 0)}</span>
                      </div>
                    ) : (
                      <button
                        onClick={startSprint}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-xs cursor-pointer shadow-md shadow-orange-500/20"
                      >
                        <Timer className="w-4 h-4" />
                        <span>Start 3-Min Jam Sprint</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Scratchpad */}
                <textarea
                  value={quickSprintDraft}
                  onChange={(e) => setQuickSprintDraft(e.target.value)}
                  placeholder="Jot down your instant breakthrough concept, materials, or visual execution..."
                  rows={4}
                  className="w-full p-4 rounded-xl bg-black/50 border border-orange-950/60 text-sm text-white placeholder-orange-500/50 focus:outline-none focus:border-orange-400 transition-colors"
                />

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-orange-400/60 font-mono-tech">
                    {quickSprintDraft.length} characters drafted
                  </span>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        setStudioInitialGlimpses([GLIMPSES[currentPromptIndex % GLIMPSES.length], GLIMPSES[4]]);
                        setActiveTab('fusion');
                      }}
                      className="px-4 py-2 rounded-xl bg-[#02140a] hover:bg-[#032213] text-orange-300 border border-orange-950/60 text-xs font-bold cursor-pointer"
                    >
                      <Cpu className="w-3.5 h-3.5 inline mr-1 text-orange-400" />
                      <span>Synthesize with AI</span>
                    </button>

                    <button
                      onClick={() => {
                        setNewTitle(JAM_PROMPTS[currentPromptIndex].slice(0, 40) + '...');
                        setNewTagline(quickSprintDraft || 'Synthesized from daily prompt roulette.');
                        setIsSubmitModalOpen(true);
                      }}
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 text-black font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-lg shadow-orange-950 cursor-pointer"
                    >
                      <span>Post as Spark Card</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* TAB 4: GLIMPSE GALLERY */}
        {activeTab === 'gallery' && (
          <div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-syne text-2xl font-bold text-white">Glimpse Matrix Explorer</h2>
                <p className="text-xs text-orange-200/70">Inspect high-fidelity glimpses from the opening scroll animation and extract palettes.</p>
              </div>

              {/* Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {['all', 'editorial', 'cinema', 'design', 'cyber', 'nature', 'abstract'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setGalleryFilter(cat); soundFx.playChime(600); }}
                    className={`px-3 py-1 rounded-lg text-xs font-mono-tech uppercase font-bold transition-colors cursor-pointer ${
                      galleryFilter === cat
                        ? 'bg-orange-500 text-black'
                        : 'bg-[#02140a] text-orange-300 border border-orange-950/60 hover:bg-[#032213]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Matrix Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredGlimpses.map((glimpse) => (
                <div
                  key={glimpse.id}
                  onClick={() => {
                    soundFx.playChime(550);
                    onSelectGlimpse(glimpse);
                  }}
                  className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-[#02140a] border border-orange-950/60 hover:border-orange-400 cursor-pointer shadow-md hover:shadow-xl hover:shadow-orange-950/40 transition-all duration-200"
                >
                  <img
                    src={glimpse.url}
                    alt={glimpse.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2.5 flex flex-col justify-end">
                    <span className="text-[11px] font-bold text-white truncate">{glimpse.title}</span>
                    <span className="text-[9px] text-orange-300 font-mono-tech">{glimpse.creator}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* IDEA DETAIL MODAL */}
      <AnimatePresence>
        {selectedIdeaDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIdeaDetail(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-[#02140a] border border-orange-600/50 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedIdeaDetail(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-orange-400 hover:text-white border border-orange-950/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono-tech uppercase font-bold bg-orange-950/80 text-orange-300 border border-orange-700/50">
                  {selectedIdeaDetail.category}
                </span>
                <span className="text-xs text-orange-400 font-mono-tech">{selectedIdeaDetail.glimpsesCount} Glimpses Fused</span>
              </div>

              <h2 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">
                {selectedIdeaDetail.title}
              </h2>
              <p className="text-sm text-orange-100/80 mt-2 leading-relaxed font-medium">
                {selectedIdeaDetail.tagline}
              </p>

              {/* Cover */}
              <div className="my-5 h-64 rounded-2xl overflow-hidden border border-orange-950/50">
                <img
                  src={selectedIdeaDetail.coverImage}
                  alt={selectedIdeaDetail.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Specs & Tech Details */}
              {selectedIdeaDetail.specs && (
                <div className="p-4 rounded-xl bg-black/40 border border-orange-950 space-y-2 text-xs">
                  <div>
                    <span className="text-orange-400 font-mono-tech uppercase font-bold">Tech Stack: </span>
                    <span className="text-white">{selectedIdeaDetail.specs.techStack}</span>
                  </div>
                  <div>
                    <span className="text-orange-400 font-mono-tech uppercase font-bold">Target Audience: </span>
                    <span className="text-white">{selectedIdeaDetail.specs.targetAudience}</span>
                  </div>
                  <div>
                    <span className="text-orange-400 font-mono-tech uppercase font-bold">Design Mood: </span>
                    <span className="text-white">{selectedIdeaDetail.specs.designVibe}</span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-6 pt-5 border-t border-orange-950/60 flex items-center justify-between">
                <button
                  onClick={() => {
                    handleVote(selectedIdeaDetail.id);
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                    selectedIdeaDetail.hasVoted 
                      ? 'bg-orange-500 text-black' 
                      : 'bg-[#02140a] text-orange-300 border border-orange-950/60'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{selectedIdeaDetail.hasVoted ? 'Upvoted' : 'Upvote'} ({selectedIdeaDetail.votes})</span>
                </button>

                <button
                  onClick={() => {
                    handleRemixIdea(selectedIdeaDetail);
                    setSelectedIdeaDetail(null);
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 text-black font-extrabold text-xs cursor-pointer shadow-lg shadow-orange-950"
                >
                  <GitFork className="w-4 h-4" />
                  <span>Fork & Remix in Studio</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUBMIT SPARK MODAL */}
      <AnimatePresence>
        {isSubmitModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSubmitModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-[#02140a] border border-orange-600/50 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-orange-400 hover:text-white border border-orange-950/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-orange-400 font-mono-tech text-xs uppercase font-bold mb-2">
                <Sparkles className="w-4 h-4" />
                <span>IdeaJam Synthesis Hub</span>
              </div>
              <h2 className="font-syne text-2xl font-extrabold text-white">Post a New Spark</h2>
              <p className="text-xs text-orange-200/70 mt-1 mb-6">
                Share a concept, prototype, or design direction with the collective IdeaJam community.
              </p>

              <form onSubmit={handleCreateIdea} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono-tech text-orange-300 uppercase font-semibold mb-1">
                    Spark Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Kinetic Sound Sculpture"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-orange-950/60 text-sm text-white focus:outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-tech text-orange-300 uppercase font-semibold mb-1">
                    Tagline / One-liner *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={newTagline}
                    onChange={(e) => setNewTagline(e.target.value)}
                    placeholder="Describe how the idea works and what makes it extraordinary..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-orange-950/60 text-sm text-white focus:outline-none focus:border-orange-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-tech text-orange-300 uppercase font-semibold mb-1">
                      Category
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-orange-950/60 text-sm text-white focus:outline-none focus:border-orange-400"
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
                    <label className="block text-xs font-mono-tech text-orange-300 uppercase font-semibold mb-1">
                      Tags (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={newTags}
                      onChange={(e) => setNewTags(e.target.value)}
                      placeholder="e.g. AI, Optics, Sound"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-orange-950/60 text-sm text-white focus:outline-none focus:border-orange-400"
                    />
                  </div>
                </div>

                {/* Choose Visual Glimpse Cover */}
                <div>
                  <label className="block text-xs font-mono-tech text-orange-300 uppercase font-semibold mb-2">
                    Select Cover Glimpse
                  </label>
                  <div className="grid grid-cols-6 gap-2 max-h-36 overflow-y-auto p-2 bg-black/30 rounded-xl border border-orange-950/50">
                    {GLIMPSES.map((g) => (
                      <div
                        key={g.id}
                        onClick={() => setSelectedCover(g.url)}
                        className={`relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                          selectedCover === g.url
                            ? 'border-orange-400 scale-95 shadow-md shadow-orange-500/50 ring-2 ring-orange-500/50'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={g.url} alt={g.title} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-orange-300 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 text-black font-extrabold text-xs sm:text-sm shadow-lg shadow-orange-950 cursor-pointer"
                  >
                    Launch Spark
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
