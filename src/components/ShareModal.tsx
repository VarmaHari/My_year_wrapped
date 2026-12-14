import {Check, Copy, ExternalLink, Share2, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({isOpen, onClose}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://example.com';
  const shareText =
    '2026 WRAPPED — A year of learning, building, exploring across India, 24 technologies, and 8 shipped projects.';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: '2026 WRAPPED — A Year of Learning, Building & Exploring',
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // User dismissed share sheet
      }
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-modal-title"
            initial={{opacity: 0, scale: 0.95, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 12}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#140A26] border border-white/15 p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#C8FF00]">
                  Share Story
                </div>
                <h3
                  id="share-modal-title"
                  className="mt-1 font-display font-extrabold text-2xl text-white"
                >
                  Share 2026 Wrapped
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close share dialog"
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mini Wrapped Preview Card */}
            <div className="mt-5 rounded-2xl p-4 bg-gradient-to-br from-[#2E7DFF]/25 via-[#FF2D8D]/20 to-[#C8FF00]/20 border border-white/15">
              <div className="font-display font-extrabold text-lg text-white">
                2026 WRAPPED
              </div>
              <div className="mt-1 text-xs text-white/80 leading-relaxed">
                7 States &amp; Delhi · 24 Technologies · 8 Projects Built
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/8 hover:bg-white/12 border border-white/10 text-sm font-medium text-white transition-colors cursor-pointer"
              >
                <span>{copied ? 'Link copied to clipboard' : 'Copy page link'}</span>
                {copied ? (
                  <Check className="w-4 h-4 text-[#C8FF00]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4 text-white/70" aria-hidden="true" />
                )}
              </button>

              {canNativeShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#C8FF00] text-[#07030F] text-sm font-semibold hover:bg-[#d8ff4d] transition-colors cursor-pointer"
                >
                  <span>Share via Device Menu</span>
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 text-xs font-semibold text-white transition-colors"
                >
                  <span>X / Twitter</span>
                  <ExternalLink className="w-3 h-3 text-white/60" aria-hidden="true" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 text-xs font-semibold text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-white/60" aria-hidden="true" />
                </a>
                <a
                  href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 text-xs font-semibold text-white transition-colors"
                >
                  <span>WhatsApp</span>
                  <ExternalLink className="w-3 h-3 text-white/60" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
