import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Sparkles, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl bg-[#02170e] border border-orange-500/50 text-white shadow-2xl shadow-orange-950/80 backdrop-blur-xl"
          >
            <div className="mt-0.5 text-orange-400">
              {toast.type === 'spark' ? (
                <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
              ) : toast.type === 'info' ? (
                <Info className="w-4 h-4 text-amber-400" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-orange-400" />
              )}
            </div>

            <div className="flex-1 text-left">
              <div className="text-xs font-bold text-white leading-tight">{toast.title}</div>
              {toast.description && (
                <div className="text-[11px] text-orange-200/70 mt-0.5 leading-normal">
                  {toast.description}
                </div>
              )}
            </div>

            <button
              onClick={() => onDismiss(toast.id)}
              className="text-orange-400/60 hover:text-white p-0.5 rounded cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
