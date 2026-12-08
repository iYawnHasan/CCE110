import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Maximize2, X } from 'lucide-react';
import {
  COURSE_READINGS,
  POSITIONALITY_PHOTOS,
  UNSEEN_DIMENSIONS,
  type PositionalityCategory,
  type PositionalityPhotoItem,
  type ViewId,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface PositionalityViewProps {
  onNavigate: (view: ViewId) => void;
}

const FILTER_TABS: { id: PositionalityCategory; label: string }[] = [
  { id: 'all', label: 'All Chapters' },
  { id: 'hometown', label: 'Hometown' },
  { id: 'athletics', label: 'Athletics' },
  { id: 'community', label: 'Community' },
  { id: 'transfer', label: 'Transfer & UCSD' },
  { id: 'stem', label: 'Math & CS' },
];

export function PositionalityView({ onNavigate }: PositionalityViewProps) {
  const [activeCategory, setActiveCategory] = useState<PositionalityCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeCategory === 'all'
      ? POSITIONALITY_PHOTOS
      : POSITIONALITY_PHOTOS.filter((item) => item.category === activeCategory);

  const activePhoto: PositionalityPhotoItem | null =
    lightboxIndex !== null && visiblePhotos[lightboxIndex] ? visiblePhotos[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleFilterChange = (category: PositionalityCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-20">
      {/* Chapter Header */}
      <header className="space-y-6 border-b border-[#2A323D] pb-10">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#9BB8CE]">
          <span>Core Assignment 1</span>
          <span aria-hidden="true">·</span>
          <span>Identity, Community &amp; Perspective</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h1
              className="font-display font-medium tracking-tight text-[#ECEAE4] leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Positionality Remix
            </h1>
            <p className="text-base text-[#C4CBD3] leading-relaxed max-w-2xl">
              Below are the photos from my remix, along with parts of my background you can&rsquo;t
              see in pictures and the class readings they connected to.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <span className="highlighter-bar font-mono text-xs">
              Click any photo to read more
            </span>
          </div>
        </div>
      </header>

      {/* Interactive Zine Collage Photo Gallery */}
      <section aria-labelledby="zine-gallery-heading" className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2
            id="zine-gallery-heading"
            className="font-display text-2xl font-medium text-[#ECEAE4]"
          >
            Photo Gallery
          </h2>

          {/* Functional Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter positionality chapters"
            className="flex flex-wrap items-center gap-1.5 bg-[#171B20] border border-[#2A323D] p-1.5 rounded-sm"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4F833] text-[#101214] font-semibold'
                      : 'text-[#C4CBD3] hover:text-[#ECEAE4] hover:bg-[#1E242B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Polaroid / Zine Paper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visiblePhotos.map((item, idx) => (
            <article
              key={item.id}
              className={`group relative zine-paper p-4 pb-5 shadow-lg transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${item.rotationClass}`}
            >
              {/* Tactile masking tape accent */}
              <div
                aria-hidden="true"
                className="zine-tape-clear absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 -rotate-1 border border-white/20"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141619]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171B20]">
                  <ResilientImage
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.caption}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#101214]/85 text-[#ECEAE4] font-mono text-[11px] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Inspect</span>
                  </span>
                </div>

                <div className="pt-4 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#525B66]">
                    <span className="tabular-nums">{item.figureNumber}</span>
                    <span>{item.categoryLabel}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#141619]">
                    {item.title}
                  </h3>

                  <div>
                    <span className="highlighter-bar font-mono text-xs">
                      {item.highlighterTag}
                    </span>
                  </div>

                  <p className="text-sm text-[#2D333B] leading-relaxed line-clamp-3">
                    {item.reflection}
                  </p>

                  <p className="pt-2 border-t border-[#D6D1C4] font-mono text-[11px] text-[#4A535E]">
                    {item.cceConnection}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Unseen Dimensions: What a Camera Cannot Show */}
      <section aria-labelledby="unseen-heading" className="border-t border-[#2A323D] pt-14 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-xs text-[#9BB8CE]">Beyond the Photos</p>
          <h2 id="unseen-heading" className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]">
            Things a photo doesn&rsquo;t show
          </h2>
          <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
            Some of the biggest parts of my positionality don&rsquo;t show up in a campus photo or
            a team picture. Being open about these helped explain how I think about burnout,
            fairness, and class.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {UNSEEN_DIMENSIONS.map((dim) => (
            <div
              key={dim.id}
              className="bg-[#171B20] border border-[#2A323D] p-6 space-y-3"
            >
              <span className="font-mono text-xs text-[#D4F833] tabular-nums">
                {dim.index}.
              </span>
              <h3 className="font-display text-xl font-medium text-[#ECEAE4]">{dim.title}</h3>
              <p className="text-sm font-medium text-[#C8DCEB] leading-relaxed">{dim.summary}</p>
              <p className="text-sm text-[#C4CBD3] leading-relaxed">{dim.whyItMatters}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Asymmetric 70/30 Editorial Reading Spread: Full Statement + Reading Margin Notes */}
      <section
        aria-labelledby="statement-heading"
        className="border-t border-[#2A323D] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
      >
        {/* Left 70%: Complete Positionality Statement */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs text-[#9BB8CE]">
              Written Statement · October 23, 2026
            </p>
            <h2 id="statement-heading" className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]">
              Positionality Statement
            </h2>
          </div>

          <div className="bg-[#171B20] border border-[#2A323D] p-6 sm:p-8 space-y-6 max-w-2xl">
            <p className="text-[16px] text-[#ECEAE4] leading-[1.78] first-letter:text-5xl first-letter:font-display first-letter:font-semibold first-letter:text-[#D4F833] first-letter:float-left first-letter:mr-3 first-letter:leading-none">
              I am a man majoring in Mathematics and Computer Science, planning to graduate in 2028.
              I can be considered to come from a privileged background, which has allowed me access
              to resources that are unavailable to many. In addition, I am a second-generation
              student, which has made me value education throughout my entire life. Growing up, I
              had many friends who are the reason I am the way I am today. Also, running has had a
              tremendous impact on my life, as I competed competitively in high school as one of the
              best in the state. Something else that affects my positionality is the fact that I was
              diagnosed with ADHD after turning 18, which is something deemed by many to not be a
              real mental issue. Finally, I grew up with divorced parents, both of whom were in
              completely different economic statuses, making me experience both sides of the wealth
              spectrum.
            </p>

            <p className="text-[16px] text-[#C4CBD3] leading-[1.78]">
              I believe the primary audience for my Positionality Remix is my former self before I
              transferred to UCSD. I believe that my positionality makes me agree with one of the
              readings of our class, Murthy&rsquo;s &ldquo;My Parting Prescription for
              America,&rdquo; since my community is the only reason I am the way I am, which makes
              me want to give back and engage with it. I also feel similar to the reading
              &ldquo;Asters and Goldenrod,&rdquo; where my positionality gives me a unique
              perspective on my major and why I want to pursue it, and it might not be the same
              reason as other people studying the same major.
            </p>
          </div>
        </div>

        {/* Right 30%: Course Reading Margin Notes */}
        <aside aria-label="Connected CCE 110 Course Readings" className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#9BB8CE]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Connected Class Readings</span>
          </div>

          {COURSE_READINGS.map((reading) => (
            <div
              key={reading.id}
              className="bg-[#171B20] border border-[#2A323D] p-6 space-y-4"
            >
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#97A3B0]">
                  {reading.author} · {reading.year} · {reading.source}
                </p>
                <h3 className="font-display text-xl font-medium text-[#ECEAE4]">
                  &ldquo;{reading.title}&rdquo;
                </h3>
              </div>

              <p className="text-sm text-[#C4CBD3] leading-relaxed">{reading.keyIdea}</p>

              <div className="pt-3 border-t border-[#2A323D] space-y-2">
                <p className="font-mono text-[11px] text-[#D4F833]">My Connection</p>
                <p className="text-sm text-[#ECEAE4] leading-relaxed">
                  {reading.ayaanConnection}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('ok-computer')}
              className="inline-flex items-center justify-between w-full px-5 py-3.5 bg-[#D4F833] text-[#101214] font-semibold text-sm rounded-sm hover:bg-[#e1ff5c] transition-colors cursor-pointer"
            >
              <span>Continue to Core 2: OK Computer</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </section>

      {/* Fullscreen Archival Photo Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#101214]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#171B20] border border-[#2A323D] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2A323D]">
              <p className="font-mono text-xs text-[#9BB8CE] tabular-nums">
                {activePhoto.figureNumber} · {activePhoto.categoryLabel} · {lightboxIndex + 1} /{' '}
                {visiblePhotos.length}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center h-9 w-9 text-[#ECEAE4] hover:text-[#D4F833] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 bg-[#101214] flex items-center justify-center max-h-[65vh] overflow-hidden">
                <ResilientImage
                  src={activePhoto.imageSrc}
                  alt={activePhoto.imageAlt}
                  className="w-full h-full max-h-[65vh] object-contain"
                  fallbackTitle={activePhoto.title}
                />
              </div>

              <div className="md:col-span-5 p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="highlighter-bar font-mono text-xs">
                    {activePhoto.highlighterTag}
                  </span>
                  <h3
                    id="lightbox-title"
                    className="font-display text-2xl font-medium text-[#ECEAE4]"
                  >
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs font-mono text-[#97A3B0]">{activePhoto.caption}</p>
                  <p className="text-sm text-[#C4CBD3] leading-relaxed">
                    {activePhoto.reflection}
                  </p>
                  <div className="pt-3 border-t border-[#2A323D]">
                    <p className="font-mono text-[11px] text-[#9BB8CE]">CCE 110 Framework</p>
                    <p className="text-sm text-[#ECEAE4] mt-1">{activePhoto.cceConnection}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#2A323D]">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#ECEAE4] border border-[#2A323D] hover:border-[#9BB8CE] rounded-sm transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#ECEAE4] border border-[#2A323D] hover:border-[#9BB8CE] rounded-sm transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
