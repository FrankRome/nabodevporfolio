import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useContent } from '../content';

function toEmbed(url: string | null): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    const id = u.hostname.includes('youtu.be') ? u.pathname.slice(1) : u.searchParams.get('v');
    return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : null;
  } catch {
    return null;
  }
}

export const VideoModal: React.FC<{ url: string | null; title?: string; onClose: () => void }> = ({
  url,
  title,
  onClose,
}) => {
  const { ui } = useContent();
  const embed = toEmbed(url);
  const label = `${ui.video.trailer} · ${title}`;

  useEffect(() => {
    if (!embed) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [embed, onClose]);

  return (
    <AnimatePresence>
      {embed && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <motion.div
            className="w-full max-w-4xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-stone">{label}</span>
              <button onClick={onClose} className="text-muted hover:text-white" aria-label={ui.video.close}>
                <X size={22} />
              </button>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl border border-navy-line bg-black">
              <iframe
                src={embed}
                title={label}
                className="h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
