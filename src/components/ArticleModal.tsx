import React from 'react';
import { useStore } from '../context/StoreContext';
import { X, Clock, BookOpen, Share2, Sparkles, User } from 'lucide-react';
import { motion } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const ArticleModal: React.FC = () => {
  const { selectedArticleForModal, setSelectedArticleForModal, addToast } = useStore();

  const article = selectedArticleForModal;
  if (!article) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    addToast('Article Link Copied', 'Link has been copied to your clipboard.');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={() => setSelectedArticleForModal(null)}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-3xl bg-zinc-950 border border-white/15 rounded-3xl text-white shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-zinc-900/60 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase text-[#FFD100] bg-[#FFD100]/10 px-2.5 py-1 rounded-md border border-[#FFD100]/20">
              {article.category}
            </span>
            <span className="text-xs text-zinc-400">• {article.readTime} read</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              title="Share Article"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedArticleForModal(null)}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          <h1 className="text-2xl sm:text-4xl font-black font-display text-white leading-tight">
            {article.title}
          </h1>

          {/* Author bar */}
          <div className="flex items-center gap-3 py-3 border-y border-white/10">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-white/20"
            />
            <div>
              <span className="text-xs font-bold text-white block">{article.author.name}</span>
              <span className="text-[11px] text-zinc-400 block">{article.author.role} • {article.date}</span>
            </div>
          </div>

          {/* Cover Hero */}
          <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10">
            <img
              src={getSafeImageUrl(article.coverImage)}
              alt={article.title}
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Excerpt callout */}
          <div className="p-4 rounded-2xl bg-zinc-900/80 border-l-4 border-[#FFD100] text-sm text-zinc-200 italic">
            "{article.excerpt}"
          </div>

          {/* Full Content */}
          <div className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line space-y-4">
            {article.content}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-900 border-t border-white/10 flex justify-end flex-shrink-0">
          <button
            onClick={() => setSelectedArticleForModal(null)}
            className="bg-[#FFD100] text-black font-extrabold px-6 py-2 rounded-full text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
          >
            Close Article
          </button>
        </div>
      </motion.div>
    </div>
  );
};
