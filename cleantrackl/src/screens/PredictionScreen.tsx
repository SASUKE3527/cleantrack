import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Brain, Clock, AlertTriangle, TrendingUp, X, Zap, Shield } from 'lucide-react';
import { cn } from '../utils/cn';

interface PredictionScreenProps {
  onBack: () => void;
}

// Mock prediction data
const MOCK_PREDICTIONS = [
  { id: 1, lat: 40.7128, lng: -74.0060, risk: 'High', probability: 0.92, time: 'Next 24 hours', area: 'Downtown NYC' },
  { id: 2, lat: 40.7580, lng: -73.9855, risk: 'Medium', probability: 0.76, time: 'Next 48 hours', area: 'Times Square' },
  { id: 3, lat: 40.6782, lng: -73.9442, risk: 'High', probability: 0.88, time: 'Next 24 hours', area: 'Brooklyn Heights' },
  { id: 4, lat: 40.7489, lng: -73.9680, risk: 'Low', probability: 0.45, time: 'Next week', area: 'Midtown East' },
  { id: 5, lat: 40.7614, lng: -73.9776, risk: 'Medium', probability: 0.68, time: 'Next 72 hours', area: 'Central Park South' },
];

export function PredictionScreen({ onBack }: PredictionScreenProps) {
  const [selectedPrediction, setSelectedPrediction] = useState<typeof MOCK_PREDICTIONS[0] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#22c55e';
      default: return '#64748b';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-violet-100" />
            <div className="absolute inset-0 rounded-full border-4 border-violet-500 border-t-transparent animate-spin" />
            <Brain className="absolute inset-0 m-auto w-10 h-10 text-violet-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">AI Calculating Predictions...</h2>
          <p className="text-slate-600">Analyzing historical data patterns</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold text-slate-900">Future Hotspots</h1>
                  <span className="px-2 py-0.5 bg-violet-100 text-violet-700 text-xs font-medium rounded-full flex items-center gap-1">
                    <Brain className="w-3 h-3" />
                    AI Powered
                  </span>
                </div>
                <p className="text-sm text-slate-500">Predicted garbage dumping zones based on ML analysis</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                <span className="text-slate-600">High Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="text-slate-600">Medium Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-slate-600">Low Risk</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-140px)]">
        {/* Map */}
        <div className="flex-1 relative">
          <MapContainer
            center={[40.75, -73.98]}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {MOCK_PREDICTIONS.map((pred) => (
              <Circle
                key={pred.id}
                center={[pred.lat, pred.lng]}
                radius={500 + pred.probability * 300}
                pathOptions={{
                  color: getRiskColor(pred.risk),
                  fillColor: getRiskColor(pred.risk),
                  fillOpacity: 0.2,
                  weight: 2,
                  dashArray: '10, 10',
                }}
                eventHandlers={{
                  click: () => setSelectedPrediction(pred),
                }}
              >
                <Popup>
                  <div className="p-3 min-w-[200px]">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className={cn(
                        "w-5 h-5",
                        pred.risk === 'High' ? 'text-red-500' :
                        pred.risk === 'Medium' ? 'text-yellow-500' :
                        'text-green-500'
                      )} />
                      <span className="font-bold">{pred.area}</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Risk Level:</span>
                        <span className={cn(
                          "font-medium",
                          pred.risk === 'High' ? 'text-red-600' :
                          pred.risk === 'Medium' ? 'text-yellow-600' :
                          'text-green-600'
                        )}>{pred.risk}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Probability:</span>
                        <span className="font-medium">{(pred.probability * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Expected:</span>
                        <span className="font-medium">{pred.time}</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Circle>
            ))}
          </MapContainer>

          {/* Info Overlay */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur rounded-xl shadow-lg p-4 max-w-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">AI Forecast</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Dashed circles indicate predicted high-probability dumping zones based on historical patterns.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-96 bg-white border-l border-slate-200 overflow-y-auto">
          <div className="p-4">
            <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-violet-600" />
              Predicted Zones
            </h2>

            <div className="space-y-3">
              {MOCK_PREDICTIONS.map((pred) => (
                <button
                  key={pred.id}
                  onClick={() => setSelectedPrediction(pred)}
                  className={cn(
                    "w-full p-4 rounded-xl border-2 text-left transition-all",
                    selectedPrediction?.id === pred.id
                      ? "border-violet-500 bg-violet-50"
                      : "border-slate-100 hover:border-slate-300"
                  )}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-semibold text-slate-900">{pred.area}</span>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-xs font-medium",
                      pred.risk === 'High' ? 'bg-red-100 text-red-700' :
                      pred.risk === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    )}>
                      {pred.risk}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{(pred.probability * 100).toFixed(0)}% probability</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{pred.time}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Shield className="w-4 h-4" />
                      <span>Preventive action recommended</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Action Card */}
            <div className="mt-6 p-4 bg-gradient-to-r from-violet-500 to-purple-600 rounded-xl text-white">
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-6 h-6" />
                <span className="font-semibold">AI Recommendation</span>
              </div>
              <p className="text-sm text-violet-100 mb-4">
                Based on current predictions, we recommend deploying cleaning crews to Downtown NYC and Brooklyn Heights within the next 24 hours.
              </p>
              <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors">
                View Full Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}