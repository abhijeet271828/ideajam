import React, { useState } from 'react';
import { GlimpseScrollIntro } from './components/GlimpseScrollIntro';
import { MainPlatform } from './components/MainPlatform';
import { GlimpseModal } from './components/GlimpseModal';
import { ToastContainer } from './components/ToastNotification';
import { Glimpse, ToastMessage } from './types';

export default function App() {
  const [selectedGlimpse, setSelectedGlimpse] = useState<Glimpse | null>(null);
  const [preselectedGlimpseForIdea, setPreselectedGlimpseForIdea] = useState<Glimpse | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (title: string, description?: string, type: 'success' | 'info' | 'spark' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast: ToastMessage = { id, title, description, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Scroll down to the main platform area
  const handleEnterPlatform = () => {
    const platformEl = document.getElementById('ideajam-main-platform');
    if (platformEl) {
      platformEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll back to the top to replay intro
  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUseGlimpseInIdea = (glimpse: Glimpse) => {
    setPreselectedGlimpseForIdea(glimpse);
    handleEnterPlatform();
    showToast('Loaded into Studio', `Loaded "${glimpse.title}" for neural synthesis`, 'spark');
  };

  return (
    <div className="w-full min-h-screen bg-[#010904] selection:bg-orange-500 selection:text-black">
      {/* 1. The Opening Scroll Section (1st thing on opening website) */}
      <GlimpseScrollIntro
        onSelectGlimpse={(glimpse) => setSelectedGlimpse(glimpse)}
        onEnterPlatform={handleEnterPlatform}
      />

      {/* 2. The Main Platform Section (Below the intro) */}
      <MainPlatform
        onSelectGlimpse={(glimpse) => setSelectedGlimpse(glimpse)}
        onReplayIntro={handleReplayIntro}
        preselectedGlimpseForIdea={preselectedGlimpseForIdea}
        onClearPreselectedGlimpse={() => setPreselectedGlimpseForIdea(null)}
        onShowToast={showToast}
      />

      {/* 3. Glimpse Inspector Modal */}
      <GlimpseModal
        glimpse={selectedGlimpse}
        onClose={() => setSelectedGlimpse(null)}
        onUseInIdea={handleUseGlimpseInIdea}
        onOpenGlimpse={(glimpse) => setSelectedGlimpse(glimpse)}
        onShowToast={showToast}
      />

      {/* 4. Global Toast Notifications */}
      <ToastContainer
        toasts={toasts}
        onDismiss={dismissToast}
      />
    </div>
  );
}
