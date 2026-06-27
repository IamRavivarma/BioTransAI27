import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toasts: ToastMessage[];
  onClose: (id: string) => void;
}

export default function Toast({ toasts, onClose }: ToastProps) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={onClose} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onClose }: { toast: ToastMessage; onClose: (id: string) => void; key?: string }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  const config = {
    success: {
      bg: 'bg-blue-50 border-blue-200',
      icon: <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />,
      text: 'text-blue-900',
      progress: 'bg-blue-600',
    },
    error: {
      bg: 'bg-rose-50 border-rose-200',
      icon: <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />,
      text: 'text-rose-900',
      progress: 'bg-rose-500',
    },
    info: {
      bg: 'bg-slate-50 border-slate-200',
      icon: <Info className="w-5 h-5 text-slate-600 shrink-0" />,
      text: 'text-slate-900',
      progress: 'bg-slate-500',
    },
  }[toast.type];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } }}
      className={`pointer-events-auto flex flex-col overflow-hidden rounded-xl border p-4 shadow-lg backdrop-blur-md ${config.bg}`}
    >
      <div className="flex items-start gap-3">
        {config.icon}
        <div className="flex-1">
          <p className={`text-sm font-medium leading-5 ${config.text}`}>
            {toast.message}
          </p>
        </div>
        <button
          onClick={() => onClose(toast.id)}
          className="rounded-lg p-0.5 text-gray-400 hover:bg-black/5 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/5">
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: 0 }}
          transition={{ duration: 4, ease: 'linear' }}
          className={`h-full ${config.progress}`}
        />
      </div>
    </motion.div>
  );
}
