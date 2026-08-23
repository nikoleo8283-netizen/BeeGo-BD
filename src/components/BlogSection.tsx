import React from 'react';
import { useStore } from '../context/StoreContext';
import { Article } from '../types';
import { BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const BlogSection: React.FC = () => {
  const { articles, setSelectedArticleForModal } = useStore();

  return (
    <section id="beego-journal" className="py-24 bg-[#0B0B0C] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD100]/10 text-[#FFD100] border border-[#FFD100]/20 text-xs font-bold uppercase tracking-widest mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Editorial Journal</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white uppercase">
              The Beego <span className="text-[#FFD100]">Journal</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
              Deep dives into electric powertrain physics, battery longevity guides, urban commuting culture, and track telemetry.
            </p>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((art) => (
            <article
              key={art.id}
              onClick={() => setSelectedArticleForModal(art)}
              className="group rounded-2xl bg-zinc-900/70 border border-white/10 hover:border-[#FFD100]/40 overflow-hidden flex flex-col justify-between cursor-pointer transition-all hover:shadow-[0_0_20px_rgba(255,209,0,0.1)]"
            >
              <div>
                {/* Cover Image */}
                <div className="relative h-48 bg-zinc-950 overflow-hidden">
                  <img
                    src={getSafeImageUrl(art.coverImage)}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-[#FFD100] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md border border-white/10">
                    {art.category}
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] text-zinc-400 mb-2">
                    <Clock className="w-3 h-3 text-[#FFD100]" />
                    <span>{art.readTime}</span>
                    <span>•</span>
                    <span>{art.date}</span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-[#FFD100] transition-colors leading-snug line-clamp-2">
                    {art.title}
                  </h3>

                  <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="px-5 pb-5 pt-2 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={art.author.avatar}
                    alt={art.author.name}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover border border-white/20"
                  />
                  <div className="text-left">
                    <span className="text-xs font-bold text-zinc-200 block leading-none">
                      {art.author.name}
                    </span>
                    <span className="text-[10px] text-zinc-500 block mt-0.5">
                      {art.author.role}
                    </span>
                  </div>
                </div>

                <div className="w-7 h-7 rounded-full bg-zinc-800 group-hover:bg-[#FFD100] group-hover:text-black text-zinc-400 flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
