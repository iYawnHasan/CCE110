import { useState } from 'react';
import { ArrowRight, Disc3 } from 'lucide-react';
import {
  ARTIFACT_ACCESSION,
  CCE_LENS_ANALYSES,
  ERA_CONTEXTS,
  OK_COMPUTER_DOSSIER_IMAGE,
  TRACK_DOSSIERS,
  type LensId,
  type TrackId,
  type ViewId,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface ArtifactViewProps {
  onNavigate: (view: ViewId) => void;
}

export function ArtifactView({ onNavigate }: ArtifactViewProps) {
  const [eraMode, setEraMode] = useState<'1997' | '2026'>('2026');
  const [activeLensId, setActiveLensId] = useState<LensId>('critical-literacy');
  const [activeTrackId, setActiveTrackId] = useState<TrackId>('fitter-happier');
  const [activeAnnotationId, setActiveAnnotationId] = useState<string>('fh-1');

  const activeEra = ERA_CONTEXTS[eraMode];
  const activeLens =
    CCE_LENS_ANALYSES.find((lens) => lens.id === activeLensId) || CCE_LENS_ANALYSES[0];
  const activeTrack =
    TRACK_DOSSIERS.find((track) => track.id === activeTrackId) || TRACK_DOSSIERS[0];
  const activeAnnotation =
    activeTrack.annotations.find((a) => a.id === activeAnnotationId) ||
    activeTrack.annotations[0];

  const handleTrackSelect = (trackId: TrackId) => {
    setActiveTrackId(trackId);
    const nextTrack = TRACK_DOSSIERS.find((t) => t.id === trackId);
    if (nextTrack && nextTrack.annotations.length > 0) {
      setActiveAnnotationId(nextTrack.annotations[0].id);
    }
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-20">
      {/* Museum Accession Header */}
      <header className="space-y-8 border-b border-[#2A323D] pb-12">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#9BB8CE]">
          <span>Core Assignment 2</span>
          <span aria-hidden="true">·</span>
          <span>Everyday Artifacts of Community Praxis</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h1
                className="font-display font-medium tracking-tight text-[#ECEAE4] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                <span className="italic">OK Computer</span> and Modern Alienation
              </h1>
              <p className="text-base text-[#C4CBD3] leading-relaxed max-w-2xl">
                Radiohead released <em className="text-[#ECEAE4]">OK Computer</em> in 1997 while
                major corporations were consolidating quickly. The album warns that consumerism and
                corporate culture wear down real human connection, and almost 30 years later it
                still feels surprisingly accurate in the era of social feeds and algorithms.
              </p>
            </div>

            {/* Structured Artifact Metadata Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-6 border-t border-[#2A323D] text-sm">
              <div>
                <dt className="font-mono text-[11px] text-[#97A3B0]">Artist</dt>
                <dd className="text-[#ECEAE4] mt-1">{ARTIFACT_ACCESSION.creator}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#97A3B0]">Release &amp; Label</dt>
                <dd className="text-[#ECEAE4] mt-1 tabular-nums">
                  {ARTIFACT_ACCESSION.releaseYear} · {ARTIFACT_ACCESSION.label}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#97A3B0]">How People Listen</dt>
                <dd className="text-[#ECEAE4] mt-1">
                  {ARTIFACT_ACCESSION.originalMedium} → Spotify &amp; YouTube
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#97A3B0]">Main Theme</dt>
                <dd className="text-[#D4F833] mt-1 font-medium">
                  {ARTIFACT_ACCESSION.mainTheme}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 bg-[#171B20] border border-[#2A323D] p-3 flex flex-col">
              <div className="flex-1 overflow-hidden bg-white p-5 flex items-center justify-center min-h-[240px]">
                <ResilientImage
                  src={OK_COMPUTER_DOSSIER_IMAGE}
                  alt="Radiohead black and white stacked square wordmark logo"
                  className="w-full max-w-[300px] aspect-square object-contain"
                  fallbackTitle="Radiohead"
                  fallbackSubtitle="OK Computer (1997)"
                />
              </div>
              <p className="pt-3 px-1 font-mono text-xs text-[#97A3B0]">
                Radiohead · OK Computer (1997)
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive 1997 vs. 2026 Context Switcher */}
      <section aria-labelledby="era-heading" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-[#9BB8CE]">Step 2 · Historical Context</p>
            <h2 id="era-heading" className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]">
              1997 vs. 2026
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Compare historical era context"
            className="inline-flex items-center gap-1 bg-[#171B20] border border-[#2A323D] p-1 rounded-sm self-start md:self-auto"
          >
            {(['1997', '2026'] as const).map((yr) => {
              const selected = eraMode === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setEraMode(yr)}
                  className={`px-4 py-2 text-xs font-mono font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#D4F833] text-[#101214] font-semibold'
                      : 'text-[#C4CBD3] hover:text-[#ECEAE4]'
                  }`}
                >
                  {ERA_CONTEXTS[yr].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#171B20] border border-[#2A323D] p-5 space-y-2">
            <p className="font-mono text-[11px] text-[#9BB8CE]">Distribution Medium</p>
            <p className="text-sm text-[#ECEAE4] leading-relaxed">{activeEra.distribution}</p>
          </div>
          <div className="bg-[#171B20] border border-[#2A323D] p-5 space-y-2">
            <p className="font-mono text-[11px] text-[#9BB8CE]">Corporate &amp; Political Climate</p>
            <p className="text-sm text-[#ECEAE4] leading-relaxed">{activeEra.politicalClimate}</p>
          </div>
          <div className="bg-[#171B20] border border-[#2A323D] p-5 space-y-2">
            <p className="font-mono text-[11px] text-[#9BB8CE]">Sources of Alienation</p>
            <p className="text-sm text-[#ECEAE4] leading-relaxed">{activeEra.alienationSource}</p>
          </div>
          <div className="bg-[#171B20] border border-[#2A323D] p-5 space-y-2">
            <p className="font-mono text-[11px] text-[#9BB8CE]">Listener Vantage Point</p>
            <p className="text-sm text-[#ECEAE4] leading-relaxed">{activeEra.listenerExperience}</p>
          </div>
        </div>
      </section>

      {/* Interactive CCE Lens Switcher */}
      <section aria-labelledby="lens-switcher-heading" className="border-t border-[#2A323D] pt-14 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-xs text-[#9BB8CE]">
            Steps 3–5 · CCE 110 Lenses
          </p>
          <h2
            id="lens-switcher-heading"
            className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]"
          >
            Looking at <span className="italic">OK Computer</span> through four CCE lenses
          </h2>
          <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
            Each lens below shifts the focus of the analysis, highlighting different patterns in
            the album as well as where it falls short and whose voices are missing.
          </p>
        </div>

        {/* Functional Lens Tabs */}
        <div
          role="tablist"
          aria-label="CCE 110 Analytical Lenses"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {CCE_LENS_ANALYSES.map((lens, idx) => {
            const selected = lens.id === activeLens.id;
            return (
              <button
                key={lens.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveLensId(lens.id)}
                className={`p-4 text-left border rounded-sm transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#D4F833] text-[#101214] border-[#D4F833]'
                    : 'bg-[#171B20] text-[#ECEAE4] border-[#2A323D] hover:border-[#9BB8CE]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] mb-1.5">
                  <span className="tabular-nums">0{idx + 1}.</span>
                  <span>{selected ? 'Active Lens' : 'Select'}</span>
                </div>
                <p className="font-display text-lg font-semibold leading-snug">{lens.label}</p>
                <p
                  className={`text-xs mt-1 leading-snug ${
                    selected ? 'text-[#24292E]' : 'text-[#97A3B0]'
                  }`}
                >
                  {lens.shortTag}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Lens Analytical Dossier */}
        <div
          role="tabpanel"
          aria-label={`${activeLens.label} analysis`}
          className="bg-[#171B20] border border-[#2A323D] p-6 sm:p-8 lg:p-10 space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs text-[#9BB8CE]">
                CCE 110 Guiding Question · {activeLens.label}
              </p>
              <p className="font-display italic text-lg text-[#C8DCEB]">
                &ldquo;{activeLens.guidingQuestion}&rdquo;
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4] pt-2">
                {activeLens.headline}
              </h3>
              <p className="text-base text-[#C4CBD3] leading-relaxed">{activeLens.thesis}</p>
            </div>

            <div className="lg:col-span-5 zine-paper p-6 space-y-3">
              <span className="highlighter-bar font-mono text-xs">
                Key Takeaway
              </span>
              <p className="text-sm text-[#141619] leading-relaxed font-medium">
                {activeLens.keyTakeaway}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#2A323D]">
            {activeLens.evidencePoints.map((point, index) => (
              <div key={point.label} className="space-y-2">
                <p className="font-mono text-xs text-[#D4F833] tabular-nums">
                  0{index + 1} · {point.label}
                </p>
                <p className="text-sm text-[#C4CBD3] leading-relaxed">{point.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annotated Track Explorer */}
      <section aria-labelledby="track-explorer-heading" className="border-t border-[#2A323D] pt-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs text-[#9BB8CE]">
              Key Tracks
            </p>
            <h2
              id="track-explorer-heading"
              className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]"
            >
              Track Breakdown
            </h2>
            <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
              These three songs from my Core 2 analysis break down the mainstream narratives{' '}
              <em className="text-[#ECEAE4]">OK Computer</em> pushes back against.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail: Analog Track Selector */}
          <div className="lg:col-span-4 space-y-3" role="tablist" aria-label="OK Computer key tracks">
            {TRACK_DOSSIERS.map((track) => {
              const isSelected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTrackSelect(track.id)}
                  className={`w-full p-5 text-left border rounded-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E242B] border-[#D4F833]'
                      : 'bg-[#171B20] border-[#2A323D] hover:border-[#9BB8CE]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#97A3B0] tabular-nums">
                    <span className={isSelected ? 'text-[#D4F833] font-semibold' : ''}>
                      Track {track.trackNumber} · {track.sideLabel}
                    </span>
                    <span>{track.duration}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <h3 className="font-display text-xl font-medium text-[#ECEAE4]">
                      {track.title}
                    </h3>
                    <Disc3
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#D4F833]' : 'text-[#525B66]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-[#9BB8CE]">
                    Primary Lens: {track.primaryLens}
                  </p>
                </button>
              );
            })}

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('connections')}
                className="inline-flex items-center justify-between w-full px-5 py-3.5 bg-[#D4F833] text-[#101214] font-semibold text-sm rounded-sm hover:bg-[#e1ff5c] transition-colors cursor-pointer"
              >
                <span>Connect Core 1 &amp; Core 2</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Panel: Track Liner Notes + Interactive Annotation Markers */}
          <div className="lg:col-span-8 bg-[#171B20] border border-[#2A323D] p-6 sm:p-8 space-y-8">
            <div className="space-y-4 border-b border-[#2A323D] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-[#9BB8CE] tabular-nums">
                  Track {activeTrack.trackNumber} · {activeTrack.duration} · {activeTrack.primaryLens}
                </p>
                <p className="font-mono text-xs text-[#D4F833]">
                  What It Does: {activeTrack.culturalWork.join(' · ')}
                </p>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]">
                &ldquo;{activeTrack.title}&rdquo;
              </h3>

              <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
                {activeTrack.summary}
              </p>

              <p className="font-display italic text-base text-[#C8DCEB] pt-1">
                {activeTrack.motifQuote}
              </p>
            </div>

            {/* Interactive Annotation Pin Selector */}
            <div className="space-y-5">
              <p className="font-mono text-xs text-[#97A3B0]">
                Track notes
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeTrack.annotations.map((ann) => {
                  const selected = ann.id === activeAnnotation.id;
                  return (
                    <button
                      key={ann.id}
                      type="button"
                      onClick={() => setActiveAnnotationId(ann.id)}
                      aria-pressed={selected}
                      className={`p-3.5 text-left border rounded-sm transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#D4F833] text-[#101214] border-[#D4F833]'
                          : 'bg-[#101214] text-[#ECEAE4] border-[#2A323D] hover:border-[#9BB8CE]'
                      }`}
                    >
                      <span className="font-mono text-[11px] tabular-nums block">
                        Note {ann.marker} · {ann.category}
                      </span>
                      <span className="font-medium text-sm mt-1 block leading-snug">
                        {ann.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Annotation Detail Breakdown */}
              <div className="bg-[#101214] border border-[#2A323D] p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#2A323D]">
                  <h4 className="font-display text-xl font-medium text-[#ECEAE4]">
                    {activeAnnotation.marker}. {activeAnnotation.title}
                  </h4>
                  <span className="font-mono text-xs text-[#9BB8CE]">
                    {activeAnnotation.cceFramework}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] text-[#97A3B0]">Dominant Narrative</p>
                    <p className="text-sm text-[#C4CBD3] leading-relaxed">
                      {activeAnnotation.dominantNarrative}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] text-[#D4F833]">Critical Reading</p>
                    <p className="text-sm text-[#ECEAE4] leading-relaxed">
                      {activeAnnotation.criticalReading}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
