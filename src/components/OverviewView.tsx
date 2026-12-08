import { ArrowRight } from 'lucide-react';
import { OK_COMPUTER_COVER_IMAGE, type ViewId } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface OverviewViewProps {
  onNavigate: (view: ViewId) => void;
  visitedViews: ViewId[];
}

const ROADMAP_STEPS: {
  number: string;
  viewId: ViewId;
  kicker: string;
  title: string;
  summary: string;
  actionLabel: string;
}[] = [
  {
    number: '01',
    viewId: 'positionality',
    kicker: 'Core Assignment 1',
    title: 'Positionality Remix',
    summary:
      'My photos, written statement, and notes on growing up in LA, running cross country, transferring to UCSD, getting diagnosed with ADHD after 18, and connecting that to Murthy and Kimmerer.',
    actionLabel: 'View Positionality',
  },
  {
    number: '02',
    viewId: 'ok-computer',
    kicker: 'Core Assignment 2',
    title: 'OK Computer',
    summary:
      'My breakdown of Radiohead\'s 1997 album using CCE 110 lenses, how it lands differently in 2026 than in 1997, and track notes on Fitter Happier, Electioneering, and No Surprises.',
    actionLabel: 'View OK Computer',
  },
  {
    number: '03',
    viewId: 'connections',
    kicker: 'Core 1 & Core 2',
    title: 'Connections',
    summary:
      'A closer look at how my background shaped what I noticed in OK Computer, along with a reference overview of all six CCE 110 lenses.',
    actionLabel: 'View Connections',
  },
];

export function OverviewView({ onNavigate, visitedViews }: OverviewViewProps) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-20">
      {/* Split-Screen Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <p className="font-mono text-xs text-[#9BB8CE] tracking-wide">
              CCE 110 · Eighth College, UC San Diego · By Ayaan Hasan
            </p>

            <h1
              className="font-display font-medium tracking-tight text-[#ECEAE4] leading-[1.08]"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
            >
              The Essence of CCE 110
            </h1>

            <p className="text-base sm:text-lg text-[#C4CBD3] leading-relaxed max-w-2xl">
              This site brings together the two core assignments from CCE 110. It walks through my{' '}
              <strong className="font-semibold text-[#ECEAE4]">Positionality Remix</strong> and my
              analysis of Radiohead&rsquo;s 1997 album{' '}
              <em className="text-[#ECEAE4]">OK Computer</em>, looking at how personal background
              shapes the way people examine community issues.
            </p>

            <div className="pt-2">
              <span className="highlighter-bar font-mono text-xs tracking-wide">
                Core 1: Positionality + Core 2: OK Computer
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('positionality')}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#D4F833] text-[#101214] rounded-sm hover:bg-[#e1ff5c] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECEAE4]"
            >
              <span>Start with Core 1</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('connections')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C8DCEB] hover:text-[#D4F833] underline underline-offset-4 decoration-[#2A323D] hover:decoration-[#D4F833] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>See how Core 1 &amp; Core 2 connect</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Anchor */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 bg-[#171B20] border border-[#2A323D] p-3 flex flex-col">
            <div className="relative flex-1 overflow-hidden bg-[#101214] min-h-[280px]">
              <ResilientImage
                src={OK_COMPUTER_COVER_IMAGE}
                alt="Radiohead OK Computer album cover artwork"
                className="w-full h-full object-cover"
                fallbackTitle="OK Computer — Radiohead"
                fallbackSubtitle="1997 album artwork"
              />
            </div>
            <div className="pt-3 px-1 flex items-center justify-between gap-4 font-mono text-xs text-[#97A3B0]">
              <span>Radiohead · OK Computer</span>
              <span className="tabular-nums">1997</span>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 3-Column Course Roadmap */}
      <section aria-labelledby="roadmap-heading" className="space-y-8 border-t border-[#2A323D] pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs text-[#9BB8CE]">What&rsquo;s on This Site</p>
            <h2
              id="roadmap-heading"
              className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]"
            >
              Three parts of the project
            </h2>
          </div>
          <p className="text-sm text-[#97A3B0] max-w-md">
            Each section can be read in order or explored individually, from Core 1 to Core 2 and
            the connections between them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROADMAP_STEPS.map((step) => {
            const isVisited = visitedViews.includes(step.viewId);
            return (
              <article
                key={step.viewId}
                className="group bg-[#171B20] border border-[#2A323D] hover:border-[#9BB8CE] transition-colors p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs text-[#97A3B0]">
                    <span className="tabular-nums text-[#D4F833] font-medium">{step.number}.</span>
                    {isVisited && <span>Visited</span>}
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-[#9BB8CE]">{step.kicker}</p>
                    <h3 className="font-display text-xl font-medium text-[#ECEAE4] group-hover:text-[#D4F833] transition-colors">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#C4CBD3] leading-relaxed">{step.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(step.viewId)}
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-[#2A323D] text-sm font-medium text-[#ECEAE4] group-hover:text-[#D4F833] transition-colors cursor-pointer"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* How Core 1 and Core 2 Fit Together */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-[#2A323D] pt-14">
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono text-xs text-[#9BB8CE]">Course Structure</p>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]">
            How Core 1 and Core 2 fit together
          </h2>
          <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
            At first glance, a personal positionality project and an analysis of an everyday
            artifact like an album can seem completely separate. Working through both assignments
            shows how closely they build on each other.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="zine-paper p-6 space-y-3">
            <p className="font-mono text-xs text-[#4A535E]">01 · Core 1</p>
            <h3 className="font-display text-xl font-semibold text-[#141619]">
              Starting with personal perspective
            </h3>
            <p className="text-sm text-[#2D333B] leading-relaxed">
              Core 1 focuses on looking honestly at personal background, the communities that
              shaped it, and the blind spots that come with it before analyzing anything else.
            </p>
          </div>

          <div className="bg-[#171B20] border border-[#2A323D] p-6 space-y-3">
            <p className="font-mono text-xs text-[#9BB8CE]">02 · Core 2</p>
            <h3 className="font-display text-xl font-medium text-[#ECEAE4]">
              Examining an everyday artifact
            </h3>
            <p className="text-sm text-[#C4CBD3] leading-relaxed">
              Core 2 takes that same mindset and applies it to something people already listen to
              or see every day, asking what ideas it pushes back against and whose voices it leaves
              out.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
