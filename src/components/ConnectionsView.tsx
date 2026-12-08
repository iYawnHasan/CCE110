import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  CCE_FRAMEWORKS,
  CORE1_NODES,
  CORE2_NODES,
  SYNTHESIS_EDGES,
  type ViewId,
} from '../data/content';

interface ConnectionsViewProps {
  onNavigate: (view: ViewId) => void;
}

export function ConnectionsView({ onNavigate }: ConnectionsViewProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('c1-math-cs');

  const activeEdges = useMemo(() => {
    if (!selectedNodeId) return SYNTHESIS_EDGES;
    return SYNTHESIS_EDGES.filter(
      (edge) => edge.core1Id === selectedNodeId || edge.core2Id === selectedNodeId
    );
  }, [selectedNodeId]);

  const connectedIds = useMemo(() => {
    const ids = new Set<string>();
    activeEdges.forEach((edge) => {
      ids.add(edge.core1Id);
      ids.add(edge.core2Id);
    });
    return ids;
  }, [activeEdges]);

  const selectedNodeLabel = useMemo(() => {
    const found = [...CORE1_NODES, ...CORE2_NODES].find((n) => n.id === selectedNodeId);
    return found ? `${found.index} · ${found.label}` : 'All Core 1 ↔ Core 2 Connections';
  }, [selectedNodeId]);

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-20">
      {/* Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end border-b border-[#2A323D] pb-10">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#9BB8CE]">
            <span>CCE 110</span>
            <span aria-hidden="true">·</span>
            <span>Core 1 &amp; Core 2</span>
          </div>

          <h1
            className="font-display font-medium tracking-tight text-[#ECEAE4] leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            Connecting Positionality and <span className="italic text-[#C8DCEB]">OK Computer</span>
          </h1>
        </div>

        <div className="lg:col-span-5">
          <p className="text-base text-[#C4CBD3] leading-relaxed">
            Click any item below from my Core 1 Positionality Remix or my Core 2{' '}
            <em className="text-[#ECEAE4]">OK Computer</em> project to see how my own background
            shaped what I noticed in the album.
          </p>
        </div>
      </header>

      {/* Interactive Core 1 <-> Core 2 Node Bridge */}
      <section aria-labelledby="node-bridge-heading" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#9BB8CE]">Core 1 to Core 2</p>
            <h2 id="node-bridge-heading" className="font-display text-2xl font-medium text-[#ECEAE4] mt-1">
              Selected: {selectedNodeLabel}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedNodeId('')}
            disabled={selectedNodeId === ''}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono border border-[#2A323D] text-[#ECEAE4] rounded-sm hover:border-[#9BB8CE] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Show All ({SYNTHESIS_EDGES.length})</span>
          </button>
        </div>

        {/* Two-Column Bipartite Node Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: Core 1 Positionality Dimensions */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#2A323D]">
              <p className="font-mono text-xs text-[#D4F833]">
                Column A · Core 1 Positionality
              </p>
              <span className="font-mono text-[11px] text-[#97A3B0]">4 Items</span>
            </div>

            <div className="space-y-3">
              {CORE1_NODES.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isConnected = selectedNodeId !== '' && connectedIds.has(node.id);
                const isDimmed = selectedNodeId !== '' && !isConnected;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() =>
                      setSelectedNodeId((prev) => (prev === node.id ? '' : node.id))
                    }
                    aria-pressed={isSelected}
                    className={`w-full p-5 text-left border rounded-sm transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#D4F833] text-[#101214] border-[#D4F833]'
                        : isConnected
                        ? 'bg-[#1E242B] text-[#ECEAE4] border-[#9BB8CE]'
                        : 'bg-[#171B20] text-[#ECEAE4] border-[#2A323D] hover:border-[#9BB8CE]'
                    } ${isDimmed ? 'opacity-50 hover:opacity-100' : ''}`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                      <span className="tabular-nums font-semibold">{node.index}</span>
                      <span>
                        {isSelected
                          ? 'Selected'
                          : isConnected
                          ? 'Connected'
                          : 'Select Node'}
                      </span>
                    </div>
                    <p className="font-display text-lg font-semibold leading-snug">{node.label}</p>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed ${
                        isSelected ? 'text-[#24292E]' : 'text-[#97A3B0]'
                      }`}
                    >
                      {node.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Core 2 OK Computer Analytical Themes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#2A323D]">
              <p className="font-mono text-xs text-[#9BB8CE]">
                Column B · Core 2 OK Computer
              </p>
              <span className="font-mono text-[11px] text-[#97A3B0]">4 Items</span>
            </div>

            <div className="space-y-3">
              {CORE2_NODES.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isConnected = selectedNodeId !== '' && connectedIds.has(node.id);
                const isDimmed = selectedNodeId !== '' && !isConnected;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() =>
                      setSelectedNodeId((prev) => (prev === node.id ? '' : node.id))
                    }
                    aria-pressed={isSelected}
                    className={`w-full p-5 text-left border rounded-sm transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#D4F833] text-[#101214] border-[#D4F833]'
                        : isConnected
                        ? 'bg-[#1E242B] text-[#ECEAE4] border-[#D4F833]'
                        : 'bg-[#171B20] text-[#ECEAE4] border-[#2A323D] hover:border-[#9BB8CE]'
                    } ${isDimmed ? 'opacity-50 hover:opacity-100' : ''}`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                      <span className="tabular-nums font-semibold">{node.index}</span>
                      <span>
                        {isSelected
                          ? 'Selected'
                          : isConnected
                          ? 'Connected'
                          : 'Select Node'}
                      </span>
                    </div>
                    <p className="font-display text-lg font-semibold leading-snug">{node.label}</p>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed ${
                        isSelected ? 'text-[#24292E]' : 'text-[#97A3B0]'
                      }`}
                    >
                      {node.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Synthesis Reading Cards */}
        <div className="space-y-5 pt-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-[#9BB8CE] tabular-nums">
              Showing {activeEdges.length} {activeEdges.length === 1 ? 'connection' : 'connections'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeEdges.map((edge) => {
              const sourceNode = CORE1_NODES.find((n) => n.id === edge.core1Id);
              const targetNode = CORE2_NODES.find((n) => n.id === edge.core2Id);

              return (
                <article
                  key={edge.id}
                  className="bg-[#171B20] border border-[#2A323D] p-6 sm:p-7 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#97A3B0] tabular-nums">
                      <span className="text-[#D4F833] font-medium">
                        {sourceNode?.index} → {targetNode?.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{edge.connectionTheme}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#ECEAE4]">
                      {edge.headline}
                    </h3>

                    <p className="text-sm text-[#C4CBD3] leading-relaxed">{edge.explanation}</p>
                  </div>

                  <div className="pt-4 border-t border-[#2A323D]">
                    <p className="font-mono text-[11px] text-[#9BB8CE]">
                      {edge.readingAnchor}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CCE 110 Six-Lens Framework Companion */}
      <section
        aria-labelledby="framework-matrix-heading"
        className="border-t border-[#2A323D] pt-14 space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs text-[#9BB8CE]">
              CCE 110 Lenses
            </p>
            <h2
              id="framework-matrix-heading"
              className="font-display text-2xl sm:text-3xl font-medium text-[#ECEAE4]"
            >
              The six CCE 110 lenses
            </h2>
            <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
              Core 2 centers on analyzing a cultural artifact through two or three frameworks from
              the course. This project focused on Critical Literacy, Praxis, and Positionality,
              while the remaining lenses point to broader ways of examining community knowledge and
              action.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('works-cited')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D4F833] hover:text-[#e1ff5c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Works Cited</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto border border-[#2A323D] bg-[#171B20]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#2A323D] bg-[#14181D] font-mono text-xs text-[#9BB8CE]">
                <th className="py-3.5 px-5 font-medium">CCE Lens</th>
                <th className="py-3.5 px-5 font-medium">Key Vocabulary</th>
                <th className="py-3.5 px-5 font-medium">Role in This Project</th>
                <th className="py-3.5 px-5 font-medium">Focus &amp; Application</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A323D] text-sm">
              {CCE_FRAMEWORKS.map((fw) => (
                <tr key={fw.name} className="hover:bg-[#1B2027] transition-colors">
                  <td className="py-4 px-5 font-display text-base font-medium text-[#ECEAE4] whitespace-nowrap">
                    {fw.name}
                  </td>
                  <td className="py-4 px-5 text-[#97A3B0] max-w-xs">{fw.focusKeywords}</td>
                  <td className="py-4 px-5 font-mono text-xs whitespace-nowrap">
                    <span
                      className={
                        fw.appliedHere === 'Primary Lens'
                          ? 'text-[#D4F833] font-semibold'
                          : fw.appliedHere === 'Secondary Thread'
                          ? 'text-[#C8DCEB]'
                          : 'text-[#97A3B0]'
                      }
                    >
                      {fw.appliedHere}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-[#C4CBD3] leading-relaxed max-w-md">
                    {fw.focusAndApplication}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
