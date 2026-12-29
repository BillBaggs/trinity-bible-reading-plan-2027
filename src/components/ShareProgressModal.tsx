import React, { useEffect, useState } from 'react';
import { X, Share2, Download, Copy, Check } from 'lucide-react';
import {
  ShareCardStats,
  buildProgressTextSummary,
  renderShareCardBlob,
} from '../utils/shareCard';

interface ShareProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: ShareCardStats;
}

export const ShareProgressModal: React.FC<ShareProgressModalProps> = ({
  isOpen,
  onClose,
  stats,
}) => {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    let createdUrl: string | null = null;
    setCopied(false);
    setStatus(null);
    setBlob(null);
    setPreviewUrl(null);

    renderShareCardBlob(stats).then((b) => {
      if (cancelled || !b) return;
      createdUrl = URL.createObjectURL(b);
      setBlob(b);
      setPreviewUrl(createdUrl);
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelled = true;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, stats, onClose]);

  if (!isOpen) return null;

  const canShareFiles = (() => {
    if (!blob || typeof navigator === 'undefined' || !navigator.canShare) return false;
    try {
      const f = new File([blob], 'trinity-bible-progress-2027.png', { type: 'image/png' });
      return navigator.canShare({ files: [f] });
    } catch {
      return false;
    }
  })();

  const handleShare = async () => {
    if (!blob) return;
    try {
      const file = new File([blob], 'trinity-bible-progress-2027.png', { type: 'image/png' });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: 'Trinity Bible Reading Plan 2027',
          text: buildProgressTextSummary(stats),
          files: [file],
        });
        setStatus('Shared!');
        return;
      }
      if (navigator.share) {
        await navigator.share({
          title: 'Trinity Bible Reading Plan 2027',
          text: buildProgressTextSummary(stats),
        });
        setStatus('Shared!');
      }
    } catch (err) {
      if ((err as DOMException)?.name !== 'AbortError') {
        setStatus('Could not share from this browser — try Download PNG or Copy Text.');
      }
    }
  };

  const handleDownload = () => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trinity-bible-progress-${new Date().toISOString().slice(0, 10)}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setStatus('Image saved!');
  };

  const handleCopyText = async () => {
    const text = buildProgressTextSummary(stats);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setStatus('Summary copied — ready to paste in your small-group chat!');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus('Copy failed — please try Download PNG.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share reading progress"
    >
      <div
        className="w-full max-w-md max-h-[90dvh] bg-card rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-sheet-up border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-header-bg text-white shrink-0">
          <h2 className="text-[16px] font-black tracking-tight flex items-center gap-2">
            <Share2 className="w-4 h-4 text-trinity-gold" />
            Share Progress Card
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share preview"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 space-y-3.5 pb-safe">
          {/* Card Preview */}
          <div className="aspect-square w-full max-w-[340px] mx-auto rounded-2xl overflow-hidden shadow-lg border border-line bg-[#125F89] flex items-center justify-center">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Trinity Bible Reading Plan progress card"
                className="w-full h-full object-contain block"
              />
            ) : (
              <span className="font-serif-italic text-white/80 text-[14px]">
                Generating progress card…
              </span>
            )}
          </div>

          {status && (
            <p className="text-center text-[12px] font-semibold text-accent-text">{status}</p>
          )}

          {/* Action Buttons */}
          <div className="space-y-2">
            {canShareFiles && (
              <button
                type="button"
                onClick={handleShare}
                className="w-full h-11 rounded-xl bg-trinity-blue text-white text-[13.5px] font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
              >
                <Share2 className="w-4 h-4" />
                Share Image
              </button>
            )}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownload}
                disabled={!blob}
                className="h-10 rounded-xl bg-blue-wash text-accent-text text-[12.5px] font-bold flex items-center justify-center gap-1.5 disabled:opacity-40 active:scale-[0.98] transition-all"
              >
                <Download className="w-4 h-4" />
                Download PNG
              </button>
              <button
                type="button"
                onClick={handleCopyText}
                className="h-10 rounded-xl border border-line-strong text-ink text-[12.5px] font-bold flex items-center justify-center gap-1.5 hover:bg-card-subtle active:scale-[0.98] transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-accent-text" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy Text'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
