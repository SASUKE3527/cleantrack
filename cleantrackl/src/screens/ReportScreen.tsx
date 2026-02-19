import { useState, useRef, useEffect } from 'react';
import { Camera, MapPin, Upload, AlertTriangle, X, Loader2, CheckCircle } from 'lucide-react';
import { cn } from '../utils/cn';

interface ReportScreenProps {
  onSubmit: (reportId: number) => void;
  onBack: () => void;
}

const WASTE_TYPES = [
  { value: 'plastic', label: 'Plastic', color: 'bg-blue-100 text-blue-700' },
  { value: 'organic', label: 'Organic', color: 'bg-green-100 text-green-700' },
  { value: 'construction', label: 'Construction', color: 'bg-orange-100 text-orange-700' },
  { value: 'e-waste', label: 'E-Waste', color: 'bg-purple-100 text-purple-700' },
];

const SEVERITY_LEVELS = [
  { value: 'low', label: 'Low', color: 'bg-green-500' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-500' },
  { value: 'high', label: 'High', color: 'bg-red-500' },
];

export function ReportScreen({ onSubmit, onBack }: ReportScreenProps) {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [wasteType, setWasteType] = useState('plastic');
  const [severity, setSeverity] = useState('medium');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Get location on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: 'Fetching address...',
          });
          // Simulate reverse geocoding
          setTimeout(() => {
            setLocation(prev => prev ? { ...prev, address: 'Current Location Detected' } : null);
          }, 1000);
        },
        () => {
          setLocation({
            lat: 40.7128,
            lng: -74.0060,
            address: 'New York, NY (Default)',
          });
        }
      );
    }
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setShowCamera(true);
    } catch (err) {
      console.error('Camera access denied:', err);
      fileInputRef.current?.click();
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg');
      setCapturedImage(imageData);
      setShowCamera(false);
      
      // Stop camera stream
      const stream = video.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCapturedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!capturedImage || !location) return;
    
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    onSubmit(Math.floor(Math.random() * 10000));
  };

  if (showCamera) {
    return (
      <div className="fixed inset-0 bg-black z-50 flex flex-col">
        <div className="flex items-center justify-between p-4 bg-black">
          <button onClick={() => setShowCamera(false)} className="text-white p-2">
            <X className="w-6 h-6" />
          </button>
          <span className="text-white font-medium">Take Photo</span>
          <div className="w-10" />
        </div>
        <div className="flex-1 relative">
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
          <canvas ref={canvasRef} className="hidden" />
        </div>
        <div className="p-6 bg-black">
          <button
            onClick={capturePhoto}
            className="w-20 h-20 mx-auto rounded-full border-4 border-white bg-white/20 flex items-center justify-center"
          >
            <div className="w-16 h-16 rounded-full bg-white" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
          <h1 className="text-2xl font-bold text-slate-900">Report Garbage</h1>
        </div>

        <div className="space-y-6">
          {/* Image Capture Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Camera className="w-5 h-5 text-emerald-600" />
              Photo Evidence
            </h2>
            
            {!capturedImage ? (
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={startCamera}
                  className="flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-emerald-300 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-all"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Camera className="w-7 h-7 text-emerald-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">Take Photo</span>
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-slate-300 rounded-xl hover:border-slate-500 hover:bg-slate-50 transition-all"
                >
                  <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
                    <Upload className="w-7 h-7 text-slate-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">Upload</span>
                </button>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={capturedImage}
                  alt="Captured"
                  className="w-full h-64 object-cover rounded-xl"
                />
                <button
                  onClick={() => setCapturedImage(null)}
                  className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* Location Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              Location
            </h2>
            {location ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <span className="text-sm text-slate-700">{location.address}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-xs text-slate-500 block">Latitude</span>
                    <span className="font-mono text-sm text-slate-700">{location.lat.toFixed(6)}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-xs text-slate-500 block">Longitude</span>
                    <span className="font-mono text-sm text-slate-700">{location.lng.toFixed(6)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="w-6 h-6 text-emerald-600 animate-spin" />
                <span className="ml-2 text-slate-600">Getting location...</span>
              </div>
            )}
          </div>

          {/* Waste Type Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Waste Type</h2>
            <div className="grid grid-cols-2 gap-3">
              {WASTE_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setWasteType(type.value)}
                  className={cn(
                    "p-4 rounded-xl border-2 text-left transition-all",
                    wasteType === type.value
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-slate-200 hover:border-emerald-300"
                  )}
                >
                  <span className={cn("inline-block px-2 py-1 rounded text-xs font-medium mb-2", type.color)}>
                    {type.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Severity Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              Severity Level
            </h2>
            <div className="flex gap-3">
              {SEVERITY_LEVELS.map((level) => (
                <button
                  key={level.value}
                  onClick={() => setSeverity(level.value)}
                  className={cn(
                    "flex-1 p-4 rounded-xl border-2 transition-all",
                    severity === level.value
                      ? "border-slate-800 bg-slate-50"
                      : "border-slate-200 hover:border-slate-400"
                  )}
                >
                  <div className={cn("w-4 h-4 rounded-full mx-auto mb-2", level.color)} />
                  <span className="text-sm font-medium text-slate-700">{level.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Additional Details</h2>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the situation (optional)..."
              className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none h-24"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!capturedImage || !location || isLoading}
            className={cn(
              "w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all",
              !capturedImage || !location || isLoading
                ? "bg-slate-300 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-600 to-teal-600 hover:shadow-lg hover:shadow-emerald-200"
            )}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Submit Report
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}