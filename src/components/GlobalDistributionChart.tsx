import { useState } from 'react';
import { Sector } from '../types';
import { ArrowUpRight, TrendingUp, Info } from 'lucide-react';

interface GlobalDistributionChartProps {
  sectors: Sector[];
  activeSectorId: string;
  onSelectSector: (id: string) => void;
}

export default function GlobalDistributionChart({
  sectors,
  activeSectorId,
  onSelectSector,
}: GlobalDistributionChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const totalBudget = sectors.reduce((sum, s) => sum + s.total, 0);

  // Map sectors into slices
  let currentAngle = -Math.PI / 2; // Start from 12 o'clock
  const slices = sectors.map((sector, idx) => {
    const fraction = sector.total / totalBudget;
    const angleSize = fraction * 2 * Math.PI;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angleSize;
    currentAngle = endAngle;

    // Direct match with the user's color scheme
    let color = '#0f766e'; // urbano
    if (sector.id === 'campesino') color = '#0369a1';
    if (sector.id === 'indigena') color = '#b45309';
    if (sector.id === 'yucumo') color = '#6d28d9';
    if (sector.id === 'palmar') color = '#be123c';

    return {
      id: sector.id,
      name: sector.name.split(' (')[0],
      fullName: sector.name,
      total: sector.total,
      percentage: fraction * 100,
      color,
      startAngle,
      endAngle,
      midAngle: (startAngle + endAngle) / 2,
    };
  });

  const polarToCartesian = (cx: number, cy: number, r: number, angleInRadians: number) => {
    return {
      x: cx + r * Math.cos(angleInRadians),
      y: cy + r * Math.sin(angleInRadians),
    };
  };

  const getSlicePath = (
    cx: number,
    cy: number,
    startAngle: number,
    endAngle: number,
    outerR: number,
    innerR: number
  ) => {
    // Prevent overlap rendering issues on 100% slice
    if (endAngle - startAngle >= 2 * Math.PI - 0.001) {
      endAngle = startAngle + 2 * Math.PI - 0.001;
    }
    const startOut = polarToCartesian(cx, cy, outerR, startAngle);
    const endOut = polarToCartesian(cx, cy, outerR, endAngle);
    const startIn = polarToCartesian(cx, cy, innerR, startAngle);
    const endIn = polarToCartesian(cx, cy, innerR, endAngle);

    const largeArcFlag = endAngle - startAngle <= Math.PI ? '0' : '1';

    return [
      `M ${startOut.x} ${startOut.y}`,
      `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${endOut.x} ${endOut.y}`,
      `L ${endIn.x} ${endIn.y}`,
      `A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${startIn.x} ${startIn.y}`,
      'Z',
    ].join(' ');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-BO', {
      style: 'currency',
      currency: 'BOB',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
      .format(amount)
      .replace('BOB', 'Bs.');
  };

  return (
    <div id="vision-global-sec" className="bg-white rounded-2xl shadow-md border border-slate-200/80 p-6 md:p-8 transition-all duration-300">
      <div className="max-w-4xl mx-auto text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200 mb-3">
          <TrendingUp className="h-3 w-3" /> Distribución Consolidada
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight flex items-center justify-center gap-2">
          🌐 Visión Global del Presupuesto
        </h2>
        <p className="text-slate-600 text-sm md:text-base leading-relaxed mt-2 max-w-2xl mx-auto">
          Analice la distribución de inversiones asignada a cada macrosector de San Borja. Seleccione el sector en el gráfico o en la leyenda para actualizar el análisis detallado de programas y obras en tiempo real.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: The Interactive Exploding Doughnut Chart */}
        <div id="doughnut-chart-col" className="lg:col-span-7 flex flex-col items-center justify-center relative">
          <div className="relative w-full max-w-[340px] md:max-w-[370px] aspect-square flex items-center justify-center">
            <svg
              viewBox="0 0 300 300"
              className="w-full h-full drop-shadow-[0_8px_24px_rgba(15,118,110,0.08)] select-none"
            >
              <defs>
                <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.15" />
                </filter>
              </defs>

              <g transform="translate(0, 0)">
                {slices.map((slice, idx) => {
                  const isHovered = hoveredIdx === idx;
                  const isActive = activeSectorId === slice.id;

                  // Translate distance along the bisecting (mid) angle
                  const explodeDist = isActive ? 8 : isHovered ? 4 : 0;
                  const tx = Math.cos(slice.midAngle) * explodeDist;
                  const ty = Math.sin(slice.midAngle) * explodeDist;

                  const outerRadius = 120;
                  const innerRadius = 80;

                  return (
                    <path
                      key={slice.id}
                      d={getSlicePath(150, 150, slice.startAngle, slice.endAngle, outerRadius, innerRadius)}
                      fill={slice.color}
                      opacity={hoveredIdx !== null && !isHovered && !isActive ? 0.75 : 1}
                      style={{
                        transform: `translate(${tx}px, ${ty}px)`,
                        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        cursor: 'pointer',
                        filter: isActive || isHovered ? 'url(#shadow)' : 'none',
                      }}
                      onClick={() => onSelectSector(slice.id)}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    />
                  );
                })}
              </g>

              {/* Central text displaying consolidated metrics */}
              <circle cx="150" cy="150" r="75" fill="#fdfbf7" className="stroke-slate-100 stroke-2" />
              <g transform="translate(150, 150)" className="text-center">
                <text
                  y="-18"
                  textAnchor="middle"
                  className="font-mono text-[9px] uppercase tracking-widest text-slate-400 font-bold"
                >
                  Presupuesto Total
                </text>
                <text
                  y="8"
                  textAnchor="middle"
                  className="font-mono text-lg font-black fill-slate-800"
                >
                  Bs. 8.81M
                </text>
                <text
                  y="26"
                  textAnchor="middle"
                  className="font-mono text-[9px] font-semibold fill-teal-600 bg-teal-50"
                >
                  {formatCurrency(totalBudget)}
                </text>
              </g>
            </svg>

            {/* Quick interactive floating hint */}
            <div className="absolute top-2 right-2 text-slate-300 pointer-events-none hover:text-slate-400 p-1 bg-white rounded-full border border-slate-100 shadow-sm animate-bounce hidden md:block">
              <span className="text-[10px] font-mono px-2 text-slate-500 font-medium">Interactivo</span>
            </div>
          </div>
        </div>

        {/* Right Column: Legend Details and Sector Cards */}
        <div id="doughnut-legend-col" className="lg:col-span-5 space-y-3">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Info className="h-3 w-3 text-teal-600" /> Distribución por Distrito
          </p>
          <div className="space-y-2.5">
            {slices.map((slice, idx) => {
              const isActive = activeSectorId === slice.id;
              const isHovered = hoveredIdx === idx;

              return (
                <button
                  id={`legend-btn-${slice.id}`}
                  key={slice.id}
                  onClick={() => onSelectSector(slice.id)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? 'bg-slate-50 border-[#0f766e] shadow-md scale-[1.02]'
                      : isHovered
                      ? 'bg-slate-50/50 border-slate-300 scale-[1.01]'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3 w-3 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
                      style={{ backgroundColor: slice.color }}
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-700 leading-none group-hover:text-slate-900">
                        {slice.fullName}
                      </h4>
                      <p className="text-xs text-slate-400 font-mono mt-1">
                        {slice.percentage.toFixed(2)}% del presupuesto global
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <div className="font-mono text-sm font-bold text-slate-800">
                      {formatCurrency(slice.total)}
                    </div>
                    <ArrowUpRight className={`h-4 w-4 text-slate-400 group-hover:text-slate-600 transition-all ${
                      isActive ? 'rotate-45' : ''
                    }`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
