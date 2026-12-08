import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { REFERENCES } from '../data/content';

function renderMlaCitation(id: string, fallback: string) {
  switch (id) {
    case 'ref-murthy':
      return (
        <>
          Murthy, Vivek H. &ldquo;My Parting Prescription for America.&rdquo; Office of the U.S.
          Surgeon General, U.S. Department of Health and Human Services, 7 Jan. 2025.
        </>
      );
    case 'ref-kimmerer':
      return (
        <>
          Kimmerer, Robin Wall. &ldquo;Asters and Goldenrod.&rdquo;{' '}
          <em>
            Braiding Sweetgrass: Indigenous Wisdom, Scientific Knowledge, and the Teachings of
            Plants
          </em>
          , Milkweed Editions, 2013, pp. 39–47.
        </>
      );
    case 'ref-radiohead':
      return (
        <>
          Radiohead. <em>OK Computer</em>. Parlophone / Capitol Records, 1997.
        </>
      );
    case 'ref-cas':
      return (
        <>
          CAS. &ldquo;The Story of Radiohead &lsquo;OK Computer.&rsquo;&rdquo;{' '}
          <em>Classic Album Sundays</em>, 15 May 2017,{' '}
          <a
            href="https://classicalbumsundays.com/album-of-the-month-radiohead-ok-computer/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9BB8CE] underline underline-offset-4 decoration-[#2A323D] hover:text-[#D4F833] hover:decoration-[#D4F833] transition-colors break-all"
          >
            classicalbumsundays.com/album-of-the-month-radiohead-ok-computer/
          </a>
          .
        </>
      );
    default:
      return fallback;
  }
}

export function WorksCitedView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2000);
  };

  return (
    <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <header className="space-y-4 border-b border-[#2A323D] pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#9BB8CE]">
          <span>MLA Format</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{REFERENCES.length} Citations</span>
        </div>

        <h1
          className="font-display font-medium tracking-tight text-[#ECEAE4] leading-[1.08]"
          style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)' }}
        >
          Works Cited
        </h1>
      </header>

      <section aria-label="MLA Works Cited">
        <ul className="divide-y divide-[#2A323D] border border-[#2A323D] bg-[#171B20]">
          {REFERENCES.map((ref) => {
            const isCopied = copiedId === ref.id;

            return (
              <li
                key={ref.id}
                className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-5"
              >
                <p className="text-[15px] sm:text-base text-[#ECEAE4] leading-[1.75] pl-8 -indent-8 max-w-3xl">
                  {renderMlaCitation(ref.id, ref.mla)}
                </p>

                <button
                  type="button"
                  onClick={() => handleCopy(ref.id, ref.mla)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono border border-[#2A323D] text-[#ECEAE4] hover:border-[#D4F833] hover:text-[#D4F833] rounded-sm transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4F833]" aria-hidden="true" />
                      <span className="text-[#D4F833]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
