import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';
import { AlertTriangle, Trash2, CheckCircle, X } from 'lucide-react';
import { cn } from '../utils/cn';

interface MapScreenProps {
  onBack: () => void;
}

// Mock reports data
const MOCK_REPORTS = [
  { id: 1, lat: 40.7128, lng: -74.0060, type: 'Plastic', severity: 'High', status: 'pending', date: '2024-01-15' },
  { id: 2, lat: 40.7580, lng: -73.9855, type: 'Organic', severity: 'Medium', status: 'resolved', date: '2024-01-14' },
  { id: 3, lat: 40.6782, lng: -73.9442, type: 'Construction', severity: 'High', status: 'pending', date: '2024-01-15' },
  { id: 4, lat: 40.7489, lng: -73.9680, type: 'E-waste', severity: 'Low', status: 'in_progress', date: '2024-01-13' },
  { id: 5, lat: 40.7614, lng: -73.9776, type: 'Plastic', severity: 'Medium', status: 'pending', date: '2024-01-15' },
  { id: 6, lat: 40.7282, lng: -73.9942, type: 'Organic', severity: 'High', status: 'pending', date: '2024-01-15' },
  { id: 7, lat: 40.7500, lng: -73.9800, type: 'Construction', severity: 'Low', status: 'resolved', date: '2024-01-12' },
  { id: 8, lat: 40.7300, lng: -74.0000, type: 'Plastic', severity: 'High', status: 'pending', date: '2024-01-15' },
];

// Custom marker icons
const getMarkerIcon = (severity: string, status: string) => {
  const color = status === 'resolved' ? '#10b981' : 
                severity === 'High' ? '#ef4444' : 
                severity === 'Medium' ? '#f59e0b' : '#22c55e';
  
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 32px;
      height: 32px;
      background-color: ${color};
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      </svg>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });
};

// Heatmap layer component
function HeatmapLayer({ reports }: { reports: typeof MOCK_REPORTS }) {
  const map = useMap();
  const heatLayerRef = useRef<any>(null);

  useEffect(() => {
    if (heatLayerRef.current) {
      map.removeLayer(heatLayerRef.current);
    }

    const heatData = reports
      .filter(r => r.status !== 'resolved')
      .map(r => [
        r.lat, 
        r.lng, 
        r.severity === 'High' ? 1 : r.severity === 'Medium' ? 0.6 : 0.3
      ]);

    // @ts-ignore - leaflet.heat types
    heatLayerRef.current = L.heatLayer(heatData, {
      radius: 25,
      blur: 15,
      maxZoom: 10,
      gradient: {
        0.4: '#22c55e',
        0.6: '#f59e0b',
        1.0: '#ef4444'
      }
    }).addTo(map);

    return () => {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
      }
    };
  }, [map, reports]);

  return null;
}

export function MapScreen({ onBack }: MapScreenProps) {
  const [timeFilter, setTimeFilter] = useState('today');
  const [typeFilter, setTypeFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [, setSelectedReport] = useState<typeof MOCK_REPORTS[0] | null>(null);

  const filteredReports = MOCK_REPORTS.filter(report => {
    if (typeFilter !== 'all' && report.type.toLowerCase() !== typeFilter) return false;
    if (severityFilter !== 'all' && report.severity.toLowerCase() !== severityFilter) return false;
    return true;
  });

  const stats = {
    total: filteredReports.length,
    high: filteredReports.filter(r => r.severity === 'High').length,
    medium: filteredReports.filter(r => r.severity === 'Medium').length,
    low: filteredReports.filter(r => r.severity === 'Low').length,
    resolved: filteredReports.filter(r => r.status === 'resolved').length,
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Garbage Hotspots</h1>
                <p className="text-sm text-slate-500">Live heatmap of reported waste areas</p>
              </div>
            </div>
            <button
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={cn(
                "px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all",
                showHeatmap
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-slate-600"
              )}
            >
              <div className={cn("w-2 h-2 rounded-full", showHeatmap ? "bg-emerald-500 animate-pulse" : "bg-slate-400")} />
              Heatmap
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="all">All Time</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">All Types</option>
              <option value="plastic">Plastic</option>
              <option value="organic">Organic</option>
              <option value="construction">Construction</option>
              <option value="e-waste">E-Waste</option>
            </select>

            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">All Severities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-slate-50 border-b border-slate-100 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center">
              <Trash2 className="w-4 h-4 text-slate-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Reports</p>
              <p className="text-lg font-bold text-slate-900">{stats.total}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">High Priority</p>
              <p className="text-lg font-bold text-red-600">{stats.high}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-yellow-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Medium Priority</p>
              <p className="text-lg font-bold text-yellow-600">{stats.medium}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Resolved</p>
              <p className="text-lg font-bold text-green-600">{stats.resolved}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <MapContainer
          center={[40.75, -73.98]}
          zoom={13}
          className="w-full h-full"
          style={{ height: 'calc(100vh - 280px)' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {showHeatmap && <HeatmapLayer reports={filteredReports} />}
          
          {filteredReports.map((report) => (
            <Marker
              key={report.id}
              position={[report.lat, report.lng]}
              icon={getMarkerIcon(report.severity, report.status)}
              eventHandlers={{
                click: () => setSelectedReport(report),
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Report #{report.id}</span>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-xs",
                      report.status === 'resolved' ? 'bg-green-100 text-green-700' :
                      report.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    )}>
                      {report.status}
                    </span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-slate-500">Type:</span> {report.type}</p>
                    <p><span className="text-slate-500">Severity:</span> 
                      <span className={cn(
                        "ml-1 font-medium",
                        report.severity === 'High' ? 'text-red-600' :
                        report.severity === 'Medium' ? 'text-yellow-600' :
                        'text-green-600'
                      )}>
                        {report.severity}
                      </span>
                    </p>
                    <p><span className="text-slate-500">Date:</span> {report.date}</p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg p-4 z-[1000]">
          <h4 className="text-sm font-semibold text-slate-900 mb-3">Legend</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500" />
              <span className="text-slate-600">High Priority</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500" />
              <span className="text-slate-600">Medium Priority</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500" />
              <span className="text-slate-600">Low Priority</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-emerald-500" />
              <span className="text-slate-600">Resolved</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}