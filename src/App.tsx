import React, { useState, useEffect, useMemo, useRef } from 'react';
import { poaData } from './data/poaData';
import { ProjectState, ProjectStatus } from './types';
import { motion, AnimatePresence } from 'motion/react';
import {
  Download,
  Upload,
  RotateCcw,
  Search,
  Filter,
  CheckCircle,
  AlertOctagon,
  Clock,
  Coins,
  Map,
  FileCheck,
  TrendingUp,
  MessageSquare,
  Sparkles,
  HelpCircle,
  Printer,
  FileDown,
  ExternalLink
} from 'lucide-react';

// Components
import GlobalDistributionChart from './components/GlobalDistributionChart';
import TerritorialRadar from './components/TerritorialRadar';
import SectorBarChart from './components/SectorBarChart';

export default function App() {
  // Load initial audit state from LocalStorage
  const getInitialStates = (): Record<string, ProjectState> => {
    try {
      const saved = localStorage.getItem('poa_2026_audit_states');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error('Failed to parse local storage states', e);
      return {};
    }
  };

  const [projectStates, setProjectStates] = useState<Record<string, ProjectState>>(getInitialStates);
  const [currentSectorId, setCurrentSectorId] = useState<string>('urbano');
  const [tableSearch, setTableSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'Todos'>('Todos');
  const [expandedPrograms, setExpandedPrograms] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'sector-detail' | 'control-social'>('sector-detail');
  const [showToolsHint, setShowToolsHint] = useState(false);

  // Synchronize state changes to LocalStorage
  const saveStatesToLocal = (states: Record<string, ProjectState>) => {
    try {
      localStorage.setItem('poa_2026_audit_states', JSON.stringify(states));
    } catch (e) {
      console.error('Failed to persist localStorage', e);
    }
  };

  const handleUpdateProjectState = (
    sectorId: string,
    programCode: string,
    projectIndex: number,
    updated: Partial<ProjectState>
  ) => {
    const key = `${sectorId}_${programCode}_${projectIndex}`;
    setProjectStates((prev) => {
      const current = prev[key] || { status: 'Pendiente', note: '' };
      const nextStates = {
        ...prev,
        [key]: {
          ...current,
          ...updated,
        },
      };
      saveStatesToLocal(nextStates);
      return nextStates;
    });
  };

  const currentSector = useMemo(() => {
    return poaData.find((s) => s.id === currentSectorId) || poaData[0];
  }, [currentSectorId]);

  // Calculations for consolidated indicators
  const totalBudget = useMemo(() => {
    return poaData.reduce((sum, s) => sum + s.total, 0);
  }, []);

  const metrics = useMemo(() => {
    let totalProjects = 0;
    let executedCount = 0;
    let changeCount = 0;
    let pendingCount = 0;

    let executedBudget = 0;
    let changeBudget = 0;
    let pendingBudget = 0;

    poaData.forEach((sector) => {
      sector.projects.forEach((proj, idx) => {
        totalProjects++;
        const key = `${sector.id}_${proj.code}_${proj.originalIndex ?? idx}`;
        const state = projectStates[key] || { status: 'Pendiente' };

        if (state.status === 'Ejecutado') {
          executedCount++;
          executedBudget += proj.amount;
        } else if (state.status === 'Cambio') {
          changeCount++;
          changeBudget += proj.amount;
        } else {
          pendingCount++;
          pendingBudget += proj.amount;
        }
      });
    });

    return {
      totalProjects,
      executedCount,
      changeCount,
      pendingCount,
      executedBudget,
      changeBudget,
      pendingBudget,
      progressPercentage: totalProjects ? (executedCount / totalProjects) * 100 : 0,
      budgetExecutionPercentage: totalBudget ? (executedBudget / totalBudget) * 105 : 0, // normalized
    };
  }, [projectStates, totalBudget]);

  const activeSectorMetrics = useMemo(() => {
    let totalCount = 0;
    let execCount = 0;
    currentSector.projects.forEach((proj, idx) => {
      totalCount++;
      const key = `${currentSector.id}_${proj.code}_${proj.originalIndex ?? idx}`;
      const state = projectStates[key] || { status: 'Pendiente' };
      if (state.status === 'Ejecutado') execCount++;
    });
    return {
      progress: totalCount ? (execCount / totalCount) * 100 : 0,
      totalCount,
      execCount,
    };
  }, [currentSector, projectStates]);

  // Auditor tools
  const handleExportAudit = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(projectStates, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `auditoria_poa_sanborja_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportAudit = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const files = event.target.files;
    if (!files || files.length === 0) return;

    fileReader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        setProjectStates(json);
        saveStatesToLocal(json);
        alert('✅ Reporte de Auditoría importado con éxito.');
      } catch (err) {
        alert('❌ Error al procesar el archivo JSON.');
      }
    };
    fileReader.readAsText(files[0]);
  };

  const handleResetAudit = () => {
    if (window.confirm('⚠️ ¿Está seguro que desea reiniciar todas las notas y estados de avance al estado inicial "Pendiente"? Esto eliminará las notas de localstorage.')) {
      setProjectStates({});
      try {
        localStorage.removeItem('poa_2026_audit_states');
      } catch (err) {}
    }
  };

  const toggleProgramCollapse = (code: string) => {
    setExpandedPrograms((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  const formatCurrencyFull = (amount: number) => {
    return new Intl.NumberFormat('es-BO', {
      style: 'currency',
      currency: 'BOB',
      minimumFractionDigits: 2,
    })
      .format(amount)
      .replace('BOB', 'Bs.');
  };

  const formatCurrencyShort = (amount: number) => {
    return new Intl.NumberFormat('es-BO', {
      style: 'currency',
      currency: 'BOB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
      .format(amount)
      .replace('BOB', 'Bs.');
  };

  // Safe table program filtering
  const tablePrograms = useMemo(() => {
    return currentSector.programs.filter((prog) => {
      const term = tableSearch.toLowerCase().trim();
      const matchName = prog.name.toLowerCase().includes(term);
      const matchCode = prog.code.toLowerCase().includes(term);

      // Check child projects
      const hasChildMatch = currentSector.projects.some((proj, idx) => {
        if (proj.code !== prog.code) return false;
        
        // Status filter guard
        if (statusFilter !== 'Todos') {
          const key = `${currentSector.id}_${proj.code}_${proj.originalIndex ?? idx}`;
          const state = projectStates[key] || { status: 'Pendiente' };
          if (state.status !== statusFilter) return false;
        }

        return (
          proj.detail.toLowerCase().includes(term) ||
          proj.community.toLowerCase().includes(term)
        );
      });

      return matchName || matchCode || hasChildMatch;
    });
  }, [currentSector, tableSearch, statusFilter, projectStates]);

  const getStatusStyle = (status: ProjectStatus) => {
    switch (status) {
      case 'Ejecutado':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Cambio':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Pendiente':
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-900 flex flex-col selection:bg-blue-100 selection:text-blue-900 scroll-smooth">
      
      {/* Top Navigation Bar in Theme Style */}
      <nav className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm tracking-tight shadow-sm select-none">SB</div>
          <div className="flex flex-col">
            <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-wider leading-none">Gobierno Autónomo de San Borja</span>
            <span className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">Control Social POA 2026</span>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-250/20">
            <button
              onClick={() => setActiveTab('sector-detail')}
              className={`px-3 py-1 text-[11px] font-bold rounded-md transition-all ${
                activeTab === 'sector-detail'
                  ? 'bg-white shadow-xs text-blue-600 border border-slate-200/60'
                  : 'text-slate-650 hover:text-slate-900'
              }`}
            >
              Fichas Técnicas
            </button>
            <button
              onClick={() => {
                setActiveTab('control-social');
                const radarEl = document.getElementById('radar-y-telemetria-sec');
                if (radarEl) radarEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`px-3 py-1 text-[11px] font-bold rounded-md transition-all ${
                activeTab === 'control-social'
                  ? 'bg-white shadow-xs text-blue-600 border border-slate-200/60'
                  : 'text-slate-650 hover:text-slate-900'
              }`}
            >
              Telemetría Radar
            </button>
          </div>
          <div className="hidden md:flex flex-col text-right px-2 border-r border-slate-150 py-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none font-mono">Inversión POA</span>
            <span className="text-xs font-black text-blue-600 font-mono mt-0.5">Bs. 8.817.838,50</span>
          </div>
          <button
            onClick={handleExportAudit}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Download className="h-3 w-3" />
            <span className="hidden sm:inline">Exportar Copia</span>
          </button>
        </div>
      </nav>

      {/* Hero Headline Section */}
      <div className="bg-white border-b border-slate-200 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <span className="bg-blue-50 text-blue-700 border border-blue-200/60 font-mono text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-md uppercase">
              Planificación y Veeduría Territorial Directa
            </span>
            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 mt-1.5">
              Presupuesto & Control Social POA 2026 — Municipio San Borja
            </h1>
            <p className="text-slate-500 text-xs md:text-sm font-medium">
              Transparencia Institucional y Fiscalización Territorial Co-participativa con los Distritos y Comunidades.
            </p>
          </div>
          
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left md:text-right shadow-inner shrink-0 min-w-[250px] transition-all hover:border-slate-300">
            <p className="text-slate-400 text-[9px] uppercase font-bold tracking-widest leading-none">Inversión Consolidada Activa</p>
            <p className="text-xl md:text-2xl font-black mt-1 text-slate-900 font-mono leading-none">
              Bs. 8.817.838,50
            </p>
            <p className="text-[10px] font-mono text-emerald-600 mt-1 font-bold leading-none">
              Respaldo Legal: Actas de Planificación 2026
            </p>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Welcome Section & Collaboration Notes */}
        <div className="bg-blue-50/60 border-l-4 border-blue-600 p-5 rounded-xl flex flex-col lg:flex-row items-start lg:items-center gap-5 border border-blue-100/50 shadow-xs">
          <div className="bg-blue-600 text-white rounded-lg p-2.5 shadow-sm shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="space-y-1 flex-grow">
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm md:text-base flex items-center gap-2">
              Auditoría Ciudadana Coordinada • San Borja 2026
            </h4>
            <p className="text-slate-600 text-xs sm:text-xs md:text-sm md:leading-relaxed">
              Este sistema de fiscalización con soporte de dispersión territorial ha sido validado en cooperación técnica con fiscalizadores sociales de <strong>Caranavi</strong> en su tránsito institucional por el Beni. Utilice la telemetría del Radar Concénico para seleccionar comunidades, verificar inversiones locales y actualizar estados físicos. Sus observaciones serán compiladas localmente de forma segura.
            </p>
          </div>
          <div className="flex gap-2 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => setShowToolsHint(!showToolsHint)}
              className="text-xs bg-white text-slate-750 font-bold border border-slate-200 rounded-lg px-3.5 py-2 hover:bg-slate-50 transition-colors flex items-center gap-1.5 shadow-xs shrink-0 flex-grow sm:flex-grow-0"
            >
              <HelpCircle className="h-3.5 w-3.5 text-slate-400" /> Guía Rápida
            </button>
            <a
              href="#explorador-detallado-sec"
              className="text-xs bg-blue-600 text-white font-bold rounded-lg px-4 py-2 hover:bg-blue-750 transition-colors flex items-center justify-center gap-1 shadow-xs shrink-0 flex-grow sm:flex-grow-0"
            >
              Ver Tabla <TrendingUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Helpful instructions overlay drawer */}
        <AnimatePresence>
          {showToolsHint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-slate-100/60 border border-slate-200 rounded-xl p-5 overflow-hidden text-xs md:text-sm text-slate-850 space-y-3"
            >
              <h5 className="font-extrabold text-slate-900 flex items-center gap-2">
                📖 Instrucciones de Uso del Dashboard:
              </h5>
              <ol className="list-decimal pl-5 space-y-1 leading-relaxed text-slate-700 font-medium">
                <li>
                  <strong>Visión Global:</strong> Muestra la distribución macro de recursos. Al pulsar sobre cualquier sector o elemento de la leyenda, el panel inferior se centrará automáticamente en dicho distrito.
                </li>
                <li>
                  <strong>Radar de Telemetría:</strong> Representa la distribución física. Pulse los botones de filtro (URB, CAMP, IND, YUC, PALM) para aislar sectores; los puntos se ordenarán equidistantes. Haga clic sobre cualquier punto para abrir su <strong>Ficha de Impacto Territorial</strong>.
                </li>
                <li>
                  <strong>Ficha y Tabla de Proyectos:</strong> Puede cambiar el estado oficial de una obra (Pendiente, Ejecutado, Cambio) y añadir notas de auditoría. Los cambios se sincronizarán instantáneamente en todo el sistema.
                </li>
                <li>
                  <strong>Carga y Respaldo:</strong> Utilice los botones de exportar al lado de las herramientas para salvar un archivo físico con su progreso para entregas oficiales.
                </li>
              </ol>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CORE STATISTIC METRIC CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="bg-blue-50 text-blue-600 rounded-lg p-3 shrink-0 border border-blue-100/70">
              <Coins className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Presupuesto Ejecutado</p>
              <h4 className="text-lg font-black font-mono text-blue-600 mt-0.5">
                {formatCurrencyShort(metrics.executedBudget)}
              </h4>
              <p className="text-[10px] text-slate-400 mt-1">
                De <span className="font-bold">{formatCurrencyShort(totalBudget)}</span>
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="bg-emerald-50 text-emerald-700 rounded-lg p-3 shrink-0 border border-emerald-100">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 font-sans">Proyectos Concluidos</p>
              <h4 className="text-xl font-black font-mono text-emerald-800 mt-0.5">
                {metrics.executedCount} / {metrics.totalProjects}
              </h4>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-14 bg-slate-100 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full" style={{ width: `${metrics.progressPercentage}%` }} />
                </div>
                <span className="text-[10px] text-emerald-600 font-bold font-mono">
                  {metrics.progressPercentage.toFixed(0)}%
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="bg-amber-50 text-amber-700 rounded-lg p-3 shrink-0 border border-amber-100">
              <AlertOctagon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Modificaciones Solicitadas</p>
              <h4 className="text-xl font-black font-mono text-amber-800 mt-0.5">
                {metrics.changeCount} Proyectos
              </h4>
              <p className="text-[10px] text-slate-400 mt-1">
                Equivale a <span className="font-bold font-mono">{formatCurrencyShort(metrics.changeBudget)}</span>
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="bg-slate-100/80 text-slate-600 rounded-lg p-3 shrink-0 border border-slate-200">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Proyectos por Ejecutar</p>
              <h4 className="text-xl font-black font-mono text-slate-700 mt-0.5 font-mono">
                {metrics.pendingCount} Pendientes
              </h4>
              <p className="text-[10px] text-slate-400 mt-1">
                Cartera por financiar: <span className="font-bold font-mono">{formatCurrencyShort(metrics.pendingBudget)}</span>
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 1: GLOBAL PRESUPUESTARY ANALYSIS */}
        <GlobalDistributionChart
          sectors={poaData}
          activeSectorId={currentSectorId}
          onSelectSector={(id) => {
            setCurrentSectorId(id);
            // Scroll user smooth to detailed browsing
            const detailEl = document.getElementById('explorador-detallado-sec');
            if (detailEl) {
              detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }}
        />

        {/* SECTION 2: CANVAS INTERACTIVE RADAR MAP */}
        <TerritorialRadar
          sectors={poaData}
          projectStates={projectStates}
          onUpdateProjectState={handleUpdateProjectState}
        />

        {/* SECTION 3: EXPLORER AND NESTED COLLAPSIBLE SCHEMAS */}
        <section id="explorador-detallado-sec" className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden scroll-mt-20 block transition-all">
          <div className="p-6 md:p-8 border-b border-slate-200 bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] bg-blue-50 text-blue-700 font-bold px-2.5 py-0.5 rounded font-mono uppercase tracking-wider mb-1.5 border border-blue-200/40">
                <FileCheck className="h-3 w-3" /> Libro Diario de Obras
              </span>
              <h2 className="text-lg md:text-xl font-bold text-slate-900">
                Explorador Detallado por Sector
              </h2>
              <p className="text-slate-500 text-xs mt-0.5">
                Desglose sistemático de programas presupuestarios, proyectos, y demandas vecinales por microsector de San Borja.
              </p>
            </div>

            {/* Auditor Backup Tools */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handleExportAudit}
                title="Descargar archivo .json con las auditorías locales para respaldo"
                className="text-xs bg-white text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 hover:bg-slate-50 flex items-center gap-1.5 font-bold shadow-xs transition-colors"
              >
                <Download className="h-3.5 w-3.5 text-slate-400" /> Exportar Copia
              </button>

              <label className="text-xs bg-white text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 hover:bg-slate-50 flex items-center gap-1.5 font-bold cursor-pointer shadow-xs transition-colors">
                <Upload className="h-3.5 w-3.5 text-slate-400" /> Importar Copia
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportAudit}
                  className="hidden"
                />
              </label>

              <button
                onClick={handleResetAudit}
                title="Limpiar todas las notas e informes del localstorage"
                className="text-xs bg-red-50 text-red-700 border border-red-150 rounded-lg px-3 py-1.5 hover:bg-red-100 flex items-center gap-1.5 font-bold transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5 text-red-400" /> Limpiar Todo
              </button>
            </div>
          </div>

          <div className="p-3 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-2 overflow-x-auto custom-scrollbar">
            {poaData.map((sector) => {
              const active = sector.id === currentSectorId;
              return (
                <button
                  key={sector.id}
                  onClick={() => setCurrentSectorId(sector.id)}
                  className={`px-3.5 py-1.5 rounded-lg font-bold text-xs shrink-0 transition-all ${
                    active
                      ? 'bg-blue-600 text-white shadow-xs border border-blue-700 scale-[1.02]'
                      : 'bg-white border border-slate-200 hover:border-slate-300 text-slate-650 hover:bg-slate-50'
                  }`}
                >
                  {sector.name}
                </button>
              );
            })}
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 xl:grid-cols-4 gap-8">
            
            {/* Left Sector Context Column */}
            <div className="xl:col-span-1 flex flex-col gap-6">
              
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-inner space-y-4">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">
                    Macrodistrito Activo
                  </span>
                  <h3 className="text-base font-black text-slate-900 leading-tight mt-0.5">
                    {currentSector.name}
                  </h3>
                </div>

                <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-xs">
                  <span className="text-[9px] uppercase font-bold text-slate-400">Fondos Consignados</span>
                  <p className="text-base font-black text-slate-900 font-mono mt-0.5">
                    {formatCurrencyFull(currentSector.total)}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs text-slate-700 font-medium font-sans">
                    <span>Avance de Obras local</span>
                    <span className="font-mono font-bold text-blue-600">{activeSectorMetrics.progress.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-slate-200/50 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${activeSectorMetrics.progress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal italic">
                    ✅ {activeSectorMetrics.execCount} de {activeSectorMetrics.totalCount} demandas vecinales marcadas como ejecutadas en auditoría.
                  </p>
                </div>
              </div>

              {/* Dynamic Program participation Horizontal Bars */}
              <SectorBarChart sector={currentSector} />

            </div>

            {/* Right Detailed Collapsible Projects Column */}
            <div className="xl:col-span-3 flex flex-col">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col h-full shadow-xs">
                
                {/* Search and Filters Strip */}
                <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col md:flex-row justify-between items-center gap-4 flex-wrap">
                  <div className="space-y-0.5 self-start">
                    <h4 className="font-bold text-sm text-slate-800">Monitoreo de Obras Recurrentes</h4>
                    <p className="text-[11px] text-slate-400">
                      Haga clic en las filas de programas generales <span className="text-blue-600 font-bold">&#10010;</span> para desglosar carpetas de proyectos.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto">
                    {/* Status Select filter */}
                    <div className="relative shrink-0 w-32 sm:w-40">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400 pointer-events-none">
                        <Filter className="h-3.5 w-3.5" />
                      </span>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | 'Todos')}
                        className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-2 py-1.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
                      >
                        <option value="Todos">⚖️ Todos</option>
                        <option value="Pendiente">⏰ Pendiente</option>
                        <option value="Ejecutado">✅ Executado</option>
                        <option value="Cambio">🔄 Cambio</option>
                      </select>
                    </div>

                    {/* Text input search */}
                    <div className="relative w-full md:w-56">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400 pointer-events-none">
                        <Search className="h-3.5 w-3.5" />
                      </span>
                      <input
                        type="text"
                        value={tableSearch}
                        onChange={(e) => setTableSearch(e.target.value)}
                        placeholder="Buscar componente..."
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Collapsible Table display */}
                <div className="overflow-x-auto overflow-y-auto custom-scrollbar max-h-[580px] w-full">
                  <table className="min-w-full text-left text-xs md:text-sm whitespace-nowrap table-fixed">
                    <thead className="bg-[#f8fafc] text-slate-500 sticky top-0 z-10 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
                      <tr>
                        <th scope="col" className="px-4 py-3.5 w-24">Código</th>
                        <th scope="col" className="px-5 py-3.5 w-1/2">Programa / Proyecto Concertado</th>
                        <th scope="col" className="px-4 py-3.5 text-right w-28">Monto</th>
                        <th scope="col" className="px-4 py-3.5 w-32">Estado</th>
                        <th scope="col" className="px-4 py-3.5 w-44">Observación Auditoría</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700 font-semibold text-xs leading-normal">
                      {tablePrograms.length > 0 ? (
                        tablePrograms.map((prog) => {
                          const isExpanded = !!expandedPrograms[prog.code] || tableSearch !== '';
                          const icon = isExpanded ? '➖' : '➕';

                          // Match projects of this program
                          const childProjects = currentSector.projects.filter(
                            (p) => p.code === prog.code
                          );

                          return (
                            <AnimatePresence key={prog.code}>
                              {/* Parent Program row */}
                              <tr
                                onClick={() => toggleProgramCollapse(prog.code)}
                                className="bg-slate-50 hover:bg-slate-100/80 cursor-pointer border-b border-slate-200 select-none group transition-all"
                              >
                                <td className="px-4 py-4 font-mono font-bold text-blue-600 border-r border-slate-200/55 bg-slate-100/50">
                                  {prog.code}
                                </td>
                                <td className="px-5 py-4 pl-3 whitespace-normal flex items-center gap-1.5 font-bold text-slate-800">
                                  <span className="text-[10px] bg-white border border-blue-200 p-1 rounded font-bold text-blue-600 leading-none mr-1.5 shadow-xs">
                                    {icon}
                                  </span>
                                  <span className="group-hover:text-blue-600 transition-colors">
                                    {prog.name} (Programa)
                                  </span>
                                </td>
                                <td className="px-4 py-4 text-right font-mono font-black text-slate-900 bg-slate-100/30">
                                  {formatCurrencyFull(prog.amount)}
                                </td>
                                <td className="px-4 py-4 text-slate-400 italic font-medium">Programa General</td>
                                <td className="px-4 py-4 text-slate-400 italic font-medium"></td>
                              </tr>

                              {/* Nested projects list */}
                              {isExpanded &&
                                childProjects.map((child, childIdx) => {
                                  // Quick search match validation
                                  const matchesText =
                                    tableSearch === '' ||
                                    child.detail.toLowerCase().includes(tableSearch.toLowerCase()) ||
                                    child.community.toLowerCase().includes(tableSearch.toLowerCase()) ||
                                    prog.name.toLowerCase().includes(tableSearch.toLowerCase());

                                  const key = `${currentSector.id}_${prog.code}_${child.originalIndex ?? childIdx}`;
                                  const state = projectStates[key] || { status: 'Pendiente', note: '' };

                                  // Status filtering check
                                  const matchesStatus =
                                    statusFilter === 'Todos' || state.status === statusFilter;

                                  if (!matchesText || !matchesStatus) return null;

                                  return (
                                    <motion.tr
                                      initial={{ opacity: 0, y: -2 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ duration: 0.1 }}
                                      key={`${key}_proj`}
                                      className="bg-white hover:bg-slate-50/50 border-b border-slate-100 transition-colors font-medium"
                                    >
                                      <td className="px-5 py-3 text-[10px] text-slate-400 font-mono pl-6 border-r border-slate-100">
                                        ↳ {prog.code}
                                      </td>
                                      <td className="px-6 py-3 whitespace-normal pl-8 break-words text-slate-650">
                                        <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 text-[10px] align-middle mr-2 font-sans">
                                          🏡 {child.community}
                                        </span>
                                        <span className="align-middle text-[12px]">{child.detail}</span>
                                      </td>
                                      <td className="px-4 py-3 text-right font-mono text-slate-600 font-bold bg-[#fafbfc]/50">
                                        {formatCurrencyFull(child.amount)}
                                      </td>
                                      <td className="px-4 py-3">
                                        <select
                                          value={state.status}
                                          onChange={(e) =>
                                            handleUpdateProjectState(
                                              currentSector.id,
                                              prog.code,
                                              child.originalIndex ?? childIdx,
                                              { status: e.target.value as ProjectStatus }
                                            )
                                          }
                                          className={`w-full p-1.5 rounded-lg text-xs border font-bold focus:outline-none focus:ring-2 transition-all ${getStatusStyle(
                                            state.status
                                          )}`}
                                        >
                                          <option value="Pendiente">⏰ Pendiente</option>
                                          <option value="Ejecutado">✅ Ejecutado</option>
                                          <option value="Cambio">🔄 Cambio</option>
                                        </select>
                                      </td>
                                      <td className="px-4 py-3">
                                        <input
                                          type="text"
                                          value={state.note}
                                          onChange={(e) =>
                                            handleUpdateProjectState(
                                              currentSector.id,
                                              prog.code,
                                              child.originalIndex ?? childIdx,
                                              { note: e.target.value }
                                            )
                                          }
                                          placeholder="Añadir comentario..."
                                          className="w-full bg-slate-50 hover:bg-slate-100/55 focus:bg-white text-xs border border-slate-200 rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium text-slate-650 transition-colors"
                                        />
                                      </td>
                                    </motion.tr>
                                  );
                                })}
                            </AnimatePresence>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-slate-400 italic">
                            ⚠️ No se encontraron carpetas o proyectos que coincidan con la búsqueda.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 border-t border-slate-100 bg-slate-50 text-[10px] md:text-xs text-slate-450 font-mono flex justify-between items-center">
                  <span>*Buscador sensitivo con autocompletado y autoexpansión.</span>
                  <span>San Borja, Beni, Bolivia.</span>
                </div>

              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 mt-16 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs md:text-sm">
          <div className="space-y-1 text-center md:text-left">
            <p className="font-bold text-slate-300">
               Libro de Actas de Conformidad y Presupuesto POA 2026
            </p>
            <p className="text-slate-500 text-xs">
              Desarrollado para fines de monitoreo social, veedurías ciudadanas y fiscalización descentralizada.
            </p>
          </div>
          <div className="text-center md:text-right font-mono">
            <p>© 2026 Gobierno Autónomo Municipal de San Borja</p>
            <p className="text-blue-400 font-bold mt-1 uppercase text-[10px] tracking-widest">
               San Borja - Beni - Bolivia
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
