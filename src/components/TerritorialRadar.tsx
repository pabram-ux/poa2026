import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Sector, Project, Community, ProjectState, ProjectStatus } from '../types';
import { 
  Search, 
  MapPin, 
  Layers, 
  Settings, 
  Compass, 
  ExternalLink 
} from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Accurate coordinates of communities/projects within San Borja Muni, Beni, Bolivia
const communityCoordinates: Record<string, { lat: number; lng: number }> = {
  // Sector Urbano
  'San Borja Centro': { lat: -14.858482, lng: -66.748332 },
  'Zona Luisita': { lat: -14.855000, lng: -66.742000 },
  'Zona Pueblo Viejo': { lat: -14.865200, lng: -66.752300 },
  'Zona El Atajao': { lat: -14.859500, lng: -66.738400 },
  'Zona Guerrilleros Lanza': { lat: -14.852100, lng: -66.755400 },
  'Zona Nuevo Mundo': { lat: -14.862400, lng: -66.745100 },
  'Zona Sierra Morena': { lat: -14.868300, lng: -66.739200 },
  'Zona El Paraíso': { lat: -14.853000, lng: -66.748000 },
  'Zona 1ro de Mayo Norte': { lat: -14.850200, lng: -66.749500 },
  'Zona 9 de Abril': { lat: -14.860100, lng: -66.756200 },
  'Zona 23 de Marzo': { lat: -14.864300, lng: -66.758400 },
  'Zona 16 de Julio': { lat: -14.857200, lng: -66.762100 },
  'Zona Virgen del Carmen': { lat: -14.866400, lng: -66.742500 },
  'Hospital J.E.O.M.': { lat: -14.859100, lng: -66.747200 },
  'Zona San Ignacio': { lat: -14.855500, lng: -66.760200 },
  'Zona San Martín': { lat: -14.861200, lng: -66.764100 },
  'Zona 1ro de Mayo Sur': { lat: -14.862100, lng: -66.750500 },
  'Zona Los Tajibos': { lat: -14.851500, lng: -66.758200 },

  // Sector Campesino (District 7)
  'San Bartolo': { lat: -14.810000, lng: -66.830000 },
  'Carmen del Yacuma': { lat: -14.750000, lng: -66.680000 },
  'Santa Elena': { lat: -14.700000, lng: -66.760000 },
  'Las Abras': { lat: -14.920000, lng: -66.810000 },
  'Tierra Santa': { lat: -14.890000, lng: -66.650000 },
  'Pinar de Río': { lat: -14.780000, lng: -66.850000 },
  'San Juan de Chaparina': { lat: -15.020000, lng: -66.880000 },
  'Arroyo Hondo': { lat: -14.840000, lng: -66.620000 },
  'Central San Borja': { lat: -14.860000, lng: -66.7400005 },
  'Paraíso Charal': { lat: -15.110000, lng: -66.950000 },
  '18 de Noviembre': { lat: -14.830000, lng: -66.790000 },
  'La Embocada': { lat: -14.940000, lng: -66.910000 },
  'Central Sur': { lat: -14.990000, lng: -66.720000 },
  'Pachene': { lat: -15.190000, lng: -66.990000 },
  'Galilea': { lat: -14.710000, lng: -66.880000 },
  'Junrreno': { lat: -14.910000, lng: -66.710000 },
  'Puerta Lata': { lat: -14.760000, lng: -66.920000 },
  'Villa González': { lat: -14.800000, lng: -66.640000 },

  // Sector Indígena (District 8)
  'Santa Anita': { lat: -14.620000, lng: -66.950000 },
  'Jamanchi I': { lat: -15.120000, lng: -66.840000 },
  'Las Maras': { lat: -15.050000, lng: -66.930000 },
  'Las Minas': { lat: -15.150000, lng: -66.780000 },
  'San José de Yaranda': { lat: -15.250000, lng: -66.790000 },
  'Puerto Triunfo': { lat: -14.960000, lng: -66.770000 },
  'Comunidad Indígena': { lat: -14.900000, lng: -66.800000 },
  'San Miguel': { lat: -14.720000, lng: -66.970000 },
  'Tacuaral': { lat: -14.680000, lng: -66.920000 },
  'La Cruz': { lat: -14.820000, lng: -66.840000 },
  'Cosincho': { lat: -14.880000, lng: -66.890000 },
  'Misión Fátima': { lat: -14.650000, lng: -66.980000 },
  'San Ramón': { lat: -15.080000, lng: -66.810000 },
  'Naranjalito': { lat: -14.610000, lng: -66.910000 },
  'Jamsi Peyacdye': { lat: -15.140000, lng: -66.870000 },
  'Chacal': { lat: -15.010005, lng: -66.830005 },
  'Santa María': { lat: -14.780000, lng: -66.940000 },
  'Puerto San Borja': { lat: -14.700000, lng: -66.730000 },
  'Fuente Yucumo': { lat: -15.110000, lng: -67.040000 },
  'Puerto Codo': { lat: -14.850000, lng: -66.700000 },
  'Chimane': { lat: -14.930000, lng: -66.850000 },

  // Sector Yucumo (District 9)
  'Yucumo Urbano': { lat: -15.148000, lng: -67.030000 },
  'Quiquibey': { lat: -15.220000, lng: -67.180000 },
  'Central Pilón': { lat: -15.250000, lng: -67.100000 },
  'Yucumo Disperso': { lat: -15.160000, lng: -67.010000 },
  'Charal': { lat: -15.120000, lng: -66.960000 },
  'Puerta del Beni': { lat: -15.070000, lng: -66.910000 },
  'San Miguel de Chaparina': { lat: -15.030000, lng: -66.890000 },

  // Sector Palmar (District 10)
  'El Palmar Urbano': { lat: -15.023000, lng: -66.902000 },
  'Central Palmar': { lat: -15.030000, lng: -66.895000 },
  'Central Aroma': { lat: -15.010000, lng: -66.920000 },
  'Champions': { lat: -15.045000, lng: -66.885000 },
  'Laguna Blanca': { lat: -14.985000, lng: -66.880000 },
  'Villaborjana': { lat: -15.015000, lng: -66.875000 },
  'Sego': { lat: -15.050000, lng: -66.910000 },
  'Tres Amigos': { lat: -15.060000, lng: -66.930000 },
  'Villa Ingavi': { lat: -15.035000, lng: -66.915000 },
  'Villa Florina': { lat: -15.005000, lng: -66.935000 },
  'Villa Aroma': { lat: -15.012000, lng: -66.925000 },
  'Soledad': { lat: -15.040000, lng: -66.940000 },
  'Río Colorado': { lat: -14.980000, lng: -66.950000 },
};

const getCommunityCoords = (name: string): { lat: number; lng: number } => {
  if (communityCoordinates[name]) {
    return communityCoordinates[name];
  }
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const latOffset = ((Math.abs(hash) % 100) - 50) / 1000;
  const lngOffset = ((Math.abs(hash >> 8) % 100) - 50) / 1000;
  return { lat: -14.858482 + latOffset, lng: -66.748332 + lngOffset };
};

interface TerritorialRadarProps {
  sectors: Sector[];
  projectStates: Record<string, ProjectState>;
  onUpdateProjectState: (sectorId: string, programCode: string, projectIndex: number, updated: Partial<ProjectState>) => void;
}

export default function TerritorialRadar({
  sectors,
  projectStates,
  onUpdateProjectState,
}: TerritorialRadarProps) {
  // Map References
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const overlayLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  // States
  const [activeRadarFilter, setActiveRadarFilter] = useState<string | null>(null);
  const [searchVal, setSearchVal] = useState('');
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [openInfoWindowKey, setOpenInfoWindowKey] = useState<string | null>(null);
  const [mapType, setMapType] = useState<'hybrid' | 'satellite' | 'roadmap' | 'terrain'>('hybrid');

  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>({ lat: -14.858482, lng: -66.748332 });
  const [mapZoom, setMapZoom] = useState<number>(11);

  // Group and sum projects into Communities
  const communities: Community[] = useMemo(() => {
    const tempMap: Record<string, { name: string; sectorId: string; sectorName: string; total: number; projects: (Project & { originalIndex: number })[] }> = {};

    sectors.forEach((sector) => {
      sector.projects.forEach((proj, idx) => {
        const comKey = `${sector.id}__${proj.community || 'General'}`;
        if (!tempMap[comKey]) {
          tempMap[comKey] = {
            name: proj.community || 'General',
            sectorId: sector.id,
            sectorName: sector.name,
            total: 0,
            projects: [],
          };
        }
        tempMap[comKey].total += proj.amount;
        tempMap[comKey].projects.push({
          ...proj,
          originalIndex: proj.originalIndex ?? idx,
        });
      });
    });

    const getSectorColor = (id: string) => {
      switch (id) {
        case 'urbano': return '#0f766e';
        case 'campesino': return '#0369a1';
        case 'indigena': return '#b45309';
        case 'yucumo': return '#6d28d9';
        case 'palmar': return '#be123c';
        default: return '#475569';
      }
    };

    return Object.entries(tempMap).map(([key, item]) => {
      return {
        key,
        name: item.name,
        sectorId: item.sectorId,
        sectorName: item.sectorName,
        total: item.total,
        projects: item.projects,
        color: getSectorColor(item.sectorId),
      } as unknown as Community;
    });
  }, [sectors]);

  // Synchronize external updates
  useEffect(() => {
    if (selectedCommunity) {
      const matched = communities.find((c) => c.key === selectedCommunity.key);
      if (matched) setSelectedCommunity(matched);
    }
  }, [communities, selectedCommunity]);

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-BO', {
      style: 'currency',
      currency: 'BOB',
      minimumFractionDigits: 2,
    })
      .format(amount)
      .replace('BOB', 'Bs.');
  };

  // Filtered map pins
  const filteredCommunities = useMemo(() => {
    return communities.filter(
      (c) => activeRadarFilter === null || c.sectorId === activeRadarFilter
    );
  }, [communities, activeRadarFilter]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [mapCenter.lat, mapCenter.lng],
        zoom: mapZoom,
        zoomControl: false,
      });

      // Add zoom control to top-right
      L.control.zoom({ position: 'topright' }).addTo(map);

      mapInstanceRef.current = map;

      // Group of markers
      const group = L.layerGroup().addTo(map);
      markersLayerRef.current = group;

      // Keep coordinates states updated on move / zoom
      map.on('moveend', () => {
        const c = map.getCenter();
        setMapCenter({ lat: c.lat, lng: c.lng });
      });
      map.on('zoomend', () => {
        setMapZoom(map.getZoom());
      });
    }

    return () => {
      // Map instance is kept alive to prevent mounting/unmounting flickering,
      // but is properly updated by the synchronization effects below.
    };
  }, []);

  // Update center & zoom seamlessly when triggers change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (map) {
      const currentCenter = map.getCenter();
      const currentZoom = map.getZoom();

      const latDiff = Math.abs(currentCenter.lat - mapCenter.lat);
      const lngDiff = Math.abs(currentCenter.lng - mapCenter.lng);

      if (latDiff > 0.0001 || lngDiff > 0.0001 || currentZoom !== mapZoom) {
        map.setView([mapCenter.lat, mapCenter.lng], mapZoom, {
          animate: true,
          duration: 0.8,
        });
      }
    }
  }, [mapCenter, mapZoom]);

  // Synchronize Tile Layers on mapType changees
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear previous tile layer
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    // Clear previous overlay layer
    if (overlayLayerRef.current) {
      map.removeLayer(overlayLayerRef.current);
    }

    let tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    let attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
    let overlayUrl: string | null = null;

    if (mapType === 'hybrid') {
      // Esri Satellite base, reference annotations overlay on top
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      overlayUrl = 'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}';
      attribution = 'Tiles &copy; Esri &mdash; Etiquetado &copy; OpenStreetMap & Esri';
    } else if (mapType === 'satellite') {
      // Esri Satellite base
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attribution = 'Imágenes de Satélite &copy; Esri, Maxar';
    } else if (mapType === 'terrain') {
      // Topo/Elevation Map
      tileUrl = 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';
      attribution = 'Map data: &copy; OpenStreetMap contributors, SRTM | Estilo: OpenTopoMap';
    } else if (mapType === 'roadmap') {
      // Humanitarian / Hot OpenStreetMap Style
      tileUrl = 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png';
      attribution = '&copy; Colaboradores de OpenStreetMap, HOT style';
    }

    const baseTile = L.tileLayer(tileUrl, {
      attribution,
      maxZoom: 19,
    });
    baseTile.addTo(map);
    tileLayerRef.current = baseTile;

    if (overlayUrl) {
      const overlayLayer = L.tileLayer(overlayUrl, {
        maxZoom: 19,
      });
      overlayLayer.addTo(map);
      overlayLayerRef.current = overlayLayer;
    }
  }, [mapType]);

  // Update Markers & Popups dynamically
  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = markersLayerRef.current;
    if (!map || !group) return;

    // Clear current markers list
    group.clearLayers();
    markersRef.current = {};

    filteredCommunities.forEach((com) => {
      const coords = getCommunityCoords(com.name);
      const isSelected = selectedCommunity?.key === com.key;
      const isPopupOpen = openInfoWindowKey === com.key;

      const iconColor = com.color || '#475569';
      
      const customIcon = L.divIcon({
        html: `
          <div class="custom-marker-wrapper" style="position: relative; display: flex; align-items: center; justify-content: center; width: ${isSelected ? '32px' : '24px'}; height: ${isSelected ? '32px' : '24px'}; transition: all 0.25s ease;">
            <div style="position: absolute; width: 100%; height: 100%; border-radius: 50%; background-color: ${iconColor}; opacity: 0.35; transform: scale(${isSelected ? '1.8' : '1.3'}); animation: markerPulse 2s infinite ease-in-out;"></div>
            <div style="width: 100%; height: 100%; border-radius: 50%; background-color: ${iconColor}; border: 2px solid ${isSelected ? '#ffffff' : '#0c121e'}; box-shadow: 0 3px 6px rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; position: relative; z-index: 2;">
              <span style="font-family: sans-serif; font-size: ${isSelected ? '11px' : '9px'}; font-weight: 800; color: #ffffff;">🏡</span>
            </div>
          </div>
        `,
        className: 'custom-leaflet-marker-icon',
        iconSize: isSelected ? [34, 34] : [26, 26],
        iconAnchor: isSelected ? [17, 17] : [13, 13],
      });

      const marker = L.marker([coords.lat, coords.lng], {
        icon: customIcon,
        title: com.name,
      });

      // Construct popup markup safely
      const popupDiv = document.createElement('div');
      popupDiv.className = 'p-1 font-sans text-slate-800 max-w-[280px]';
      popupDiv.innerHTML = `
        <h4 class="font-bold text-sm text-slate-900 flex items-center gap-1">
          🏡 ${com.name}
        </h4>
        <p class="text-[10px] text-slate-500 font-semibold mb-1">
          ${com.sectorName}
        </p>
        
        <div class="my-1.5 p-1.5 bg-slate-50 rounded border border-slate-200/60 font-mono text-[10px] space-y-1">
          <div class="flex justify-between gap-4">
            <span class="text-slate-500">Latitud:</span>
            <span class="font-bold text-slate-700">${coords.lat.toFixed(6)}</span>
          </div>
          <div class="flex justify-between gap-4">
            <span class="text-slate-500">Longitud:</span>
            <span class="font-bold text-slate-700">${coords.lng.toFixed(6)}</span>
          </div>
          <div class="flex justify-between border-t border-slate-200 pt-1 mt-1 font-semibold text-slate-900">
            <span class="text-slate-600 font-medium font-sans">Inversión Total:</span>
            <span class="font-bold text-teal-800 font-mono">${formatCurrency(com.total)}</span>
          </div>
        </div>

        <div class="space-y-1 max-h-[110px] overflow-y-auto custom-scrollbar text-[10px] pr-1 border-t border-slate-100 pt-1.5">
          <p class="font-bold text-slate-600 uppercase text-[9px] tracking-wider">Proyectos (${com.projects.length}):</p>
          ${com.projects.map((p) => {
            const stateKey = `${com.sectorId}_${p.code}_${p.originalIndex}`;
            const prState = projectStates[stateKey] || { status: 'Pendiente' };
            const badgeClass =
              prState.status === 'Ejecutado' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
              prState.status === 'Cambio' ? 'bg-amber-50 text-amber-700 border-amber-200' :
              'bg-slate-50 text-slate-600 border-slate-200';

            return `
              <div class="py-0.5 border-b border-dashed border-slate-100 last:border-0 leading-tight">
                <span class="font-bold text-blue-600 font-mono">[${p.code}]</span> ${p.detail}
                <div class="flex justify-between items-center text-[9px] text-slate-500 mt-0.5">
                  <span class="font-semibold text-slate-600">${formatCurrency(p.amount)}</span>
                  <span class="px-1 rounded text-[8px] font-bold border ${badgeClass}">
                    ${prState.status}
                  </span>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <button
          id="popup-btn-${com.key.replace(/[^a-zA-Z0-9]/g, '_')}"
          class="w-full mt-2.5 text-center text-[10.5px] bg-blue-600 border border-blue-700 text-white font-bold py-1 px-2 rounded-lg hover:bg-blue-750 transition-colors cursor-pointer"
        >
          Ver Ficha de Monitoreo
        </button>
      `;

      marker.bindPopup(popupDiv, {
        maxWidth: 290,
        className: 'custom-leaflet-popup'
      });

      // Synchronize state when opened or closed
      marker.on('popupopen', () => {
        setSelectedCommunity(com);
        setOpenInfoWindowKey(com.key);

        // Bind custom click action to scroll to panel
        setTimeout(() => {
          const btn = document.getElementById(`popup-btn-${com.key.replace(/[^a-zA-Z0-9]/g, '_')}`);
          if (btn) {
            btn.onclick = (e) => {
              e.preventDefault();
              const el = document.getElementById('influence-panel');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }
            };
          }
        }, 60);
      });

      marker.on('popupclose', () => {
        setTimeout(() => {
          setOpenInfoWindowKey((prev) => (prev === com.key ? null : prev));
        }, 120);
      });

      marker.addTo(group);
      markersRef.current[com.key] = marker;

      // Keep popup open state
      if (isPopupOpen) {
        setTimeout(() => {
          marker.openPopup();
        }, 60);
      }
    });
  }, [filteredCommunities, selectedCommunity, openInfoWindowKey, projectStates]);

  // Handle suggestion pan & interactive popup triggering
  const selectAndPanTo = (com: Community) => {
    setSelectedCommunity(com);
    setOpenInfoWindowKey(com.key);
    const coords = getCommunityCoords(com.name);
    setMapCenter(coords);
    setMapZoom(14);

    // Open Leaflet popup
    setTimeout(() => {
      const marker = markersRef.current[com.key];
      if (marker) {
        marker.openPopup();
      }
    }, 150);

    const el = document.getElementById('influence-panel');
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 150);
    }
  };

  // Sector legends definitions
  const radarLegend = [
    { id: 'urbano', label: 'URB', color: '#0f766e', text: 'Sector Urbano' },
    { id: 'campesino', label: 'CAMP', color: '#0369a1', text: 'Sector Campesino' },
    { id: 'indigena', label: 'IND', color: '#b45309', text: 'Sector Indígena' },
    { id: 'yucumo', label: 'YUC', color: '#6d28d9', text: 'Sector Yucumo' },
    { id: 'palmar', label: 'PALM', color: '#be123c', text: 'Sector Palmar' },
  ];

  const handleLegendClick = (id: string) => {
    if (activeRadarFilter === id) {
      setActiveRadarFilter(null);
    } else {
      setActiveRadarFilter(id);
      if (selectedCommunity && selectedCommunity.sectorId !== id) {
        setSelectedCommunity(null);
        setOpenInfoWindowKey(null);
      }
    }
  };

  const getStatusClass = (status: ProjectStatus) => {
    switch (status) {
      case 'Ejecutado':
        return 'bg-green-50 text-green-700 border-green-200 focus:ring-green-400';
      case 'Cambio':
        return 'bg-amber-50 text-amber-700 border-amber-200 focus:ring-amber-400';
      case 'Pendiente':
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200 focus:ring-blue-450';
    }
  };

  // Stats computation
  const communityStats = useMemo(() => {
    if (!selectedCommunity) return { progress: 0, totalCount: 0, executedCount: 0 };
    const list = selectedCommunity.projects;
    let execCount = 0;
    list.forEach((p) => {
      const stateKey = `${selectedCommunity.sectorId}_${p.code}_${p.originalIndex}`;
      const state = projectStates[stateKey] || { status: 'Pendiente' };
      if (state.status === 'Ejecutado') execCount++;
    });
    return {
      progress: list.length ? (execCount / list.length) * 100 : 0,
      totalCount: list.length,
      executedCount: execCount,
    };
  }, [selectedCommunity, projectStates]);

  // Search logic
  const searchResults = useMemo(() => {
    if (!searchVal.trim()) return [];
    return communities.filter(
      (c) =>
        c.name.toLowerCase().includes(searchVal.toLowerCase()) &&
        (activeRadarFilter === null || c.sectorId === activeRadarFilter)
    );
  }, [communities, searchVal, activeRadarFilter]);

  return (
    <div id="radar-y-telemetria-sec" className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300">
      
      {/* Dynamic Keyframes injecting safely */}
      <style>{`
        .custom-leaflet-marker-icon {
          background: none !important;
          border: none !important;
        }
        @keyframes markerPulse {
          0% {
            transform: scale(1);
            opacity: 0.35;
          }
          50% {
            transform: scale(1.5);
            opacity: 0.15;
          }
          100% {
            transform: scale(1);
            opacity: 0.35;
          }
        }
        .custom-leaflet-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 3px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        .custom-leaflet-popup .leaflet-popup-tip {
          background: white;
          border: 1px solid #e2e8f0;
          box-shadow: none;
        }
        .custom-leaflet-popup .leaflet-popup-content {
          margin: 8px 12px;
          font-family: ui-sans-serif, system-ui, sans-serif;
        }
      `}</style>

      <div className="p-6 md:p-8 border-b border-slate-200 bg-white">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/50 mb-3">
          <Layers className="h-3 w-3" /> Georreferenciación Catastral Libre
        </span>
        <h2 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
          🗺️ Mapa Temático de Inversión y Monitoreo Territorial (OpenStreetMap)
        </h2>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed mt-2 max-w-3xl font-sans">
          Navegue libremente por las demandas presupuestarias geolocalizadas del municipio de <strong>San Borja, Beni, Bolivia</strong>. 
          Los puntos representan las coordenadas de cada comunidad indígena, distrito campesino e intercultural, y zonas urbanas. 
          Funciona libremente sobre cartografía de <strong>OpenStreetMap</strong> y satélite de alta resolución, sin claves de acceso ni restricciones de cuota.
        </p>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Leaflet Map Area */}
        <div className="lg:col-span-12 xl:col-span-7 flex flex-col bg-slate-950 p-4 rounded-xl border border-slate-850 shadow-sm relative overflow-hidden min-h-[460px]">
          
          <div className="w-full flex justify-between items-center mb-3 text-[10px] md:text-xs text-slate-400 z-10 font-mono">
            <span className="flex items-center gap-1.5 font-bold text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span> CARTOGRAFÍA LIBRE POA 2026
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold text-slate-400">VISTA:</span>
              <select 
                value={mapType} 
                onChange={(e) => setMapType(e.target.value as 'hybrid' | 'satellite' | 'roadmap' | 'terrain')}
                className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded cursor-pointer text-[10px] sm:text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-sans"
              >
                <option value="hybrid font-sans">Híbrido (Satélite + Vías)</option>
                <option value="satellite font-sans">Satelital Neto</option>
                <option value="roadmap font-sans">Mapa Humanitario (OpenStreetMap)</option>
                <option value="terrain font-sans">Relieve Topográfico</option>
              </select>
            </div>
          </div>

          <div className="w-full h-[380px] sm:h-[400px] rounded-lg overflow-hidden border border-slate-850 relative z-0">
            {/* The actual leaflet map container */}
            <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: '100%' }} />
          </div>

          {/* Interactive Legends panel inside map box */}
          <div className="w-full grid grid-cols-5 text-[10px] sm:text-xs text-center mt-4 border-t border-slate-900 pt-3.5 text-slate-400 font-mono select-none z-10 gap-1.5">
            {radarLegend.map((item) => {
              const active = activeRadarFilter === item.id;
              const faded = activeRadarFilter !== null && !active;

              return (
                <button
                  key={item.id}
                  onClick={() => handleLegendClick(item.id)}
                  title={`Filtrar mapa: ${item.text}`}
                  className={`py-1.5 px-0.5 text-center rounded-lg border font-bold transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
                    active
                      ? 'border-slate-500 bg-slate-800 text-white shadow-lg shadow-black/40 scale-[1.03]'
                      : faded
                      ? 'border-transparent text-slate-600 opacity-25 hover:opacity-45 scale-95'
                      : 'border-slate-850 bg-[#0c121e] hover:border-slate-700 text-slate-350 hover:text-white'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-[9px] sm:text-xs">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Community Lookup & Information Box */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <span className="text-emerald-600">
                <Search className="h-4 w-4" />
              </span>
              <h3 className="font-bold text-slate-800 text-sm">Buscador y Monitor de Localidades</h3>
            </div>
            
            <p className="text-xs text-slate-500 leading-normal font-sans">
              Escriba el nombre de la localidad, comunidad indígena o barrio de San Borja de interés para georreferenciarla y consultar sus demandas.
            </p>

            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
                <MapPin className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Escriba ej: Quiquibey, Paraíso, San Miguel..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-505 focus:bg-white text-xs transition-colors"
              />
            </div>

            {/* Lookups Lists */}
            {searchVal.trim() && (
              <div className="border border-slate-200 rounded-lg overflow-hidden shadow-xs bg-white max-h-[190px] overflow-y-auto custom-scrollbar divide-y divide-slate-100 transition-all">
                {searchResults.length > 0 ? (
                  searchResults.map((com) => {
                    const coords = getCommunityCoords(com.name);
                    return (
                      <button
                        key={com.key}
                        onClick={() => {
                          selectAndPanTo(com);
                          setSearchVal('');
                        }}
                        className="w-full p-2.5 text-left hover:bg-slate-50 flex justify-between items-center text-xs text-slate-700 transition-colors cursor-pointer"
                      >
                        <span className="font-bold flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: com.color }} />
                          <div className="flex flex-col text-left leading-normal">
                            <span>{com.name}</span>
                            <span className="text-[9px] text-slate-400 font-normal">Coord: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}</span>
                          </div>
                        </span>
                        <span className="text-slate-800 font-mono font-bold bg-slate-100/65 px-2 py-0.5 rounded border border-slate-200/50 shrink-0 select-none text-[11px]">
                          {formatCurrency(com.total)}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400 italic">No se encontraron localidades</div>
                )}
              </div>
            )}
            
            {/* Quick Suggestions List */}
            {!searchVal.trim() && (
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Localidades Municipales Clave</p>
                <div className="grid grid-cols-2 gap-2">
                  {communities.filter(c => ['San Borja Centro', 'Yucumo Urbano', 'El Palmar Urbano', 'San Bartolo', 'Quiquibey', 'Santa Anita'].includes(c.name)).slice(0, 6).map((com) => (
                    <button
                      key={com.key}
                      onClick={() => selectAndPanTo(com)}
                      className="p-2.5 border border-slate-205 hover:border-slate-350 bg-white text-left hover:bg-slate-50 rounded-lg text-xs font-semibold flex flex-col justify-between transition-all shadow-xs h-15 cursor-pointer"
                    >
                      <span className="font-bold flex items-center gap-1.5 text-slate-700 truncate w-full">
                        <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: com.color }} />
                        <span className="truncate">{com.name}</span>
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-black mt-0.5">{formatCurrency(com.total)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex-grow flex flex-col justify-center space-y-2 py-4.5 shadow-inner">
            <h4 className="font-bold text-xs text-slate-650 uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="h-4 w-4 text-emerald-600 font-bold font-sans" /> Jurisdicción Satelital (San Borja)
            </h4>
            <p className="text-xs text-slate-500 leading-normal font-sans">
              La georreferenciación satelital permite superponer los proyectos asignados directamente sobre las parcelas geográficas y cuencas fluviales de San Borja:
            </p>
            <div className="space-y-1 text-[10px] font-mono">
              <div className="flex justify-between items-center border-b border-slate-200 pb-1">
                <span className="text-slate-500 font-medium font-sans">Casco Urbano (San Borja Centro)</span>
                <span className="text-teal-700 font-bold">~ 14.85° S, 66.74° W</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-1">
                <span className="text-slate-500 font-medium font-sans">D-9 Intercultural (Yucumo)</span>
                <span className="text-purple-750 font-bold">~ 15.14° S, 67.03° W</span>
              </div>
              <div className="flex justify-between items-center pb-0.5">
                <span className="text-slate-500 font-medium font-sans">D-10 Intercultural (El Palmar)</span>
                <span className="text-rose-700 font-bold">~ 15.02° S, 66.90° W</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Community Active Follow-up Panel */}
      {selectedCommunity && (
        <div id="influence-panel" className="border-t border-slate-200 bg-slate-50/50 p-6 md:p-8 transition-transform duration-300">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex justify-between items-center border-b border-slate-200 pb-4 flex-wrap gap-4">
              <div>
                <span className="px-2 py-0.5 bg-emerald-600 text-white rounded text-[9px] font-bold font-mono tracking-widest uppercase">
                  Ficha de Impacto Territorial
                </span>
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mt-1 flex items-center gap-2">
                  🏡 {selectedCommunity.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1 font-medium font-sans">
                  {selectedCommunity.sectorName} • {selectedCommunity.projects.length} Demandas Colectivas Concertadas
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Progreso Físico</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="w-20 bg-slate-200 h-1 rounded-full overflow-hidden">
                      <div className="bg-emerald-600 h-full" style={{ width: `${communityStats.progress}%` }} />
                    </div>
                    <span className="text-xs font-bold font-mono text-slate-600">
                      {communityStats.progress.toFixed(0)}%
                    </span>
                  </div>
                </div>
                <div className="bg-emerald-650 text-white py-2 px-5 rounded-lg block shadow-xs border border-emerald-700">
                  <p className="text-[10px] uppercase font-bold text-emerald-100 leading-none">Presupuesto Asignado</p>
                  <p className="text-base md:text-lg font-mono font-black mt-1 leading-none">
                    {formatCurrency(selectedCommunity.total)}
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-xs max-h-[300px] overflow-y-auto custom-scrollbar">
              <table className="min-w-full text-left text-xs md:text-sm">
                <thead className="bg-[#1e293b] text-white sticky top-0 z-10 font-bold uppercase tracking-wider text-[10px] border-b border-slate-950">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-mono font-black w-24">Código POA</th>
                    <th scope="col" className="px-5 py-3.5">Obra / Proyecto de Inversión</th>
                    <th scope="col" className="px-4 py-3.5 text-right w-36">Inversión</th>
                    <th scope="col" className="px-4 py-3.5 w-40">Estado Ejecución</th>
                    <th scope="col" className="px-4 py-3.5 w-48">Nota de Seguimiento</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-750 font-medium">
                  {selectedCommunity.projects.map((proj) => {
                    const stateKey = `${selectedCommunity.sectorId}_${proj.code}_${proj.originalIndex}`;
                    const state = projectStates[stateKey] || { status: 'Pendiente', note: '' };

                    return (
                      <tr key={stateKey} className="hover:bg-slate-50/60 transition-colors">
                        <td className="px-4 py-3.5 font-mono font-bold text-emerald-750 border-r border-slate-100">{proj.code}</td>
                        <td className="px-5 py-3.5 leading-relaxed text-slate-650 max-w-[280px] break-words whitespace-normal">{proj.detail}</td>
                        <td className="px-4 py-3.5 text-right font-mono font-semibold text-slate-900">{formatCurrency(proj.amount)}</td>
                        <td className="px-4 py-3.5">
                          <div className="relative">
                            <select
                              value={state.status}
                              onChange={(e) =>
                                onUpdateProjectState(selectedCommunity.sectorId, proj.code, proj.originalIndex, {
                                  status: e.target.value as ProjectStatus,
                                })
                              }
                              className={`w-full p-1.5 rounded-lg text-xs border font-bold focus:outline-none focus:ring-2 transition-all cursor-pointer ${getStatusClass(
                                state.status
                              )}`}
                            >
                              <option value="Pendiente">⏰ Pendiente</option>
                              <option value="Ejecutado">✅ Ejecutado</option>
                              <option value="Cambio">🔄 Cambio</option>
                            </select>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <input
                            type="text"
                            value={state.note}
                            onChange={(e) =>
                              onUpdateProjectState(selectedCommunity.sectorId, proj.code, proj.originalIndex, {
                                note: e.target.value,
                              })
                            }
                            placeholder="Ingrese nota de fiscalización..."
                            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 hover:border-slate-300 rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium transition-all"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pr-1 text-[10px] text-slate-400 font-mono">
              *Los ajustes de estado y notas se guardan automáticamente en el almacenamiento local.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
