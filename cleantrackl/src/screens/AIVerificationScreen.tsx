import { useState, useEffect } from 'react';
import { Brain, CheckCircle, XCircle, Sparkles, ArrowRight, RefreshCw } from 'lucide-react';
import { cn } from '../utils/cn';

interface AIVerificationScreenProps {
  reportId: number | null;
  onComplete: () => void;
  onBack: () => void;
}

export function AIVerificationScreen({ reportId, onComplete, onBack }: AIVerificationScreenProps) {
  const [status, setStatus] = useState<'analyzing' | 'success' | 'error'>('analyzing');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{
    detected: boolean;
    category: string;
    confidence: number;
    severity: string;
  } | null>(null);

  useEffect(() => {
    // Simulate AI analysis
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    // Simulate AI result after 3 seconds
    setTimeout(() => {
      const mockResult = {
        detected: Math.random() > 0.2,
        category: ['Plastic', 'Organic', 'Construction', 'E-waste'][Math.floor(Math.random() * 4)],
        confidence: 0.85 + Math.random() * 0.13,
        severity: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
      };
      
      setResult(mockResult);
      setStatus(mockResult.detected ? 'success' : 'error');
    }, 3000);

    return () => clearInterval(interval);
  }, [reportId]);

  if (status === 'analyzing') {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
        <div className="text-center max-w-md w-full">
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full border-4 border-emerald-100" />
            <div 
              className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin"
              style={{ transform: `rotate(${progress * 3.6}deg)` }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Brain className="w-12 h-12 text-emerald-600" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-4">Analyzing Image...</h2>
          <p className="text-slate-600 mb-8">
            Our AI is examining the photo to verify garbage presence and classify the waste type.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Image Processing</span>
              <span className={cn(
                "font-medium",
                progress >= 30 ? "text-emerald-600" : "text-slate-400"
              )}>
                {progress >= 30 ? 'Complete' : 'Processing...'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Object Detection</span>
              <span className={cn(
                "font-medium",
                progress >= 60 ? "text-emerald-600" : "text-slate-400"
              )}>
                {progress >= 60 ? 'Complete' : 'Processing...'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Classification</span>
              <span className={cn(
                "font-medium",
                progress >= 90 ? "text-emerald-600" : "text-slate-400"
              )}>
                {progress >= 90 ? 'Complete' : 'Processing...'}
              </span>
            </div>
          </div>

          <div className="mt-8 bg-slate-100 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (status === 'error' || !result?.detected) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
        <div className="text-center max-w-md w-full">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-red-100 flex items-center justify-center">
            <XCircle className="w-12 h-12 text-red-600" />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-4">No Garbage Detected</h2>
          <p className="text-slate-600 mb-8">
            Our AI couldn't identify garbage in the uploaded image. Please make sure the photo clearly shows waste material.
          </p>

          <div className="space-y-3">
            <button
              onClick={onBack}
              className="w-full py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
            <button
              onClick={onComplete}
              className="w-full py-3 text-slate-500 text-sm hover:text-slate-700 transition-colors"
            >
              Skip to Map
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">AI Verification Complete!</h2>
            <p className="text-emerald-100 text-sm mt-1">Report #{reportId} has been verified</p>
          </div>

          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
              <span className="text-slate-600">Garbage Detected</span>
              <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                <CheckCircle className="w-5 h-5" />
                Yes
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-600">Category</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {result.category}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-600">AI Confidence</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${result.confidence * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-slate-700">
                  {(result.confidence * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-600">Severity</span>
              <span className={cn(
                "px-3 py-1 rounded-full text-sm font-medium",
                result.severity === 'High' ? 'bg-red-100 text-red-700' :
                result.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              )}>
                {result.severity}
              </span>
            </div>

            <div className="pt-4 space-y-3">
              <button
                onClick={onComplete}
                className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-200 transition-all"
              >
                View on Map
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={onBack}
                className="w-full py-3 text-slate-500 hover:text-slate-700 transition-colors"
              >
                Submit Another Report
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-900">+10 Points Earned!</p>
              <p className="text-xs text-amber-700 mt-1">
                Thanks for helping keep our city clean. Your report has been added to the heatmap.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}