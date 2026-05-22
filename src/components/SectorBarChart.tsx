import { useMemo } from 'react';
import { Sector } from '../types';
import { Award, Layers } from 'lucide-react';

interface SectorBarChartProps {
  sector: Sector;
}

export default function SectorBarChart({ sector }: SectorBarChartProps) {
  // Safe sort of programs by investment amounts
  const sortedPrograms = useMemo(() => {
    return [...sector.programs].sort((a, b) => b.amount - a.amount);
  }, [sector]);

  // Max value for scaling
  const maxAmount = useMemo(() => {
    if (sortedPrograms.length === 0) return 1;
    return Math.max(...sortedPrograms.map((p) => p.amount));
  }, [sortedPrograms]);

  const totalProgramsSum = useMemo(() => {
    return sortedPrograms.reduce((s, p) => s + p.amount, 0);
  }, [sortedPrograms]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-BO', {
      style: 'currency',
      currency: 'BOB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
      .format(amount)
      .replace('BOB', 'Bs.');
  };

  // High contrast palette with beautiful warm/cool tones
  const barColors = [
    'bg-[#0f766e]',
    'bg-[#0369a1]',
    'bg-[#b45309]',
    'bg-[#6d28d9]',
    'bg-[#be123c]',
    'bg-emerald-700',
    'bg-indigo-700',
    'bg-orange-700',
    'bg-pink-700',
    'bg-cyan-700',
  ];

  return (
    <div id="bar-chart-sector-card" className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full bg-slate-50/20">
      <div className="border-b border-slate-100 pb-3 mb-4 flex items-center justify-between">
        <div>
          <h4 className="font-extrabold text-sm text-slate-800 tracking-tight flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-teal-600" /> Distribución por Programa
          </h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Participación física del sector</p>
        </div>
        <span className="text-[10px] bg-teal-50 text-teal-700 font-mono font-bold px-2 py-0.5 rounded border border-teal-100">
          {sortedPrograms.length} líneas
        </span>
      </div>

      {sortedPrograms.length > 0 ? (
        <div className="space-y-4 flex-grow overflow-y-auto custom-scrollbar max-h-[460px] pr-1">
          {sortedPrograms.map((prog, index) => {
            const percentageOfMax = (prog.amount / maxAmount) * 100;
            const percentageOfSector = totalProgramsSum > 0 ? (prog.amount / totalProgramsSum) * 100 : 0;
            const barBg = barColors[index % barColors.length];

            return (
              <div key={prog.code} className="space-y-1.5 group">
                <div className="flex justify-between items-start text-xs gap-3">
                  <div className="space-y-0.5 min-w-0 flex-grow">
                    <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded mr-1">
                      {prog.code}
                    </span>
                    <span className="font-bold text-slate-700 group-hover:text-amber-800 transition-colors break-words">
                      {prog.name}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono font-black text-slate-800">{formatCurrency(prog.amount)}</span>
                    <p className="text-[9px] font-medium text-slate-400 font-mono mt-0.5">{percentageOfSector.toFixed(1)}%</p>
                  </div>
                </div>

                <div className="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`${barBg} h-full rounded-full transition-all duration-1000 ease-out shadow-sm origin-left scale-x-100`}
                    style={{ width: `${Math.max(3, percentageOfMax)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center gap-2 flex-grow">
          <span className="text-slate-300">
            <Award className="h-10 w-10 stroke-1" />
          </span>
          <p className="text-slate-400 text-xs italic">Aún no se registraron programas para este distrito.</p>
        </div>
      )}
    </div>
  );
}
