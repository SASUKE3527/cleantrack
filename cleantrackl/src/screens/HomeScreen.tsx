import { Camera, Map, Brain, Trophy, Leaf, Sparkles, Shield, Users } from 'lucide-react';
import { cn } from '../utils/cn';

type ScreenType = 'home' | 'report' | 'verify' | 'map' | 'prediction' | 'rewards';

interface HomeScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const features = [
    {
      icon: Camera,
      title: 'Report Garbage',
      description: 'Snap a photo and report waste in your area',
      color: 'from-emerald-500 to-teal-500',
      action: () => onNavigate('report'),
      bgColor: 'bg-emerald-50',
    },
    {
      icon: Map,
      title: 'View Heatmap',
      description: 'See garbage hotspots across the city',
      color: 'from-blue-500 to-cyan-500',
      action: () => onNavigate('map'),
      bgColor: 'bg-blue-50',
    },
    {
      icon: Brain,
      title: 'AI Predictions',
      description: 'See where garbage might appear next',
      color: 'from-violet-500 to-purple-500',
      action: () => onNavigate('prediction'),
      bgColor: 'bg-violet-50',
    },
    {
      icon: Trophy,
      title: 'Rewards',
      description: 'Earn points and badges for reporting',
      color: 'from-amber-500 to-orange-500',
      action: () => onNavigate('rewards'),
      bgColor: 'bg-amber-50',
    },
  ];

  const stats = [
    { label: 'Reports Submitted', value: '12,847', icon: Leaf },
    { label: 'Areas Cleaned', value: '3,291', icon: Sparkles },
    { label: 'Active Users', value: '5,632', icon: Users },
    { label: 'AI Accuracy', value: '94%', icon: Shield },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-12 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5" />
        
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Waste Management</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
              Report. Detect.{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Predict.
              </span>{' '}
              Clean.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              Join thousands of eco-warriors using AI to keep our cities clean. 
              Report garbage, track hotspots, and earn rewards.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={() => onNavigate('report')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-105 transition-all duration-200"
              >
                <Camera className="w-5 h-5" />
                Report Garbage
              </button>
              <button
                onClick={() => onNavigate('map')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-xl font-semibold hover:border-emerald-300 hover:bg-emerald-50 transition-all duration-200"
              >
                <Map className="w-5 h-5" />
                View Map
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">What You Can Do</h2>
            <p className="text-slate-600 mt-2">Powerful features to help keep our environment clean</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <button
                  key={feature.title}
                  onClick={feature.action}
                  className={cn(
                    "group relative p-6 rounded-2xl text-left transition-all duration-300",
                    "hover:shadow-xl hover:-translate-y-1",
                    "bg-white border border-slate-100"
                  )}
                >
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center mb-4",
                    "bg-gradient-to-br",
                    feature.color,
                    "shadow-lg group-hover:scale-110 transition-transform"
                  )}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                  <div className={cn(
                    "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity",
                    feature.bgColor
                  )} style={{ zIndex: -1 }} />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-12 bg-gradient-to-r from-emerald-900 to-teal-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 mb-4">
                    <Icon className="w-6 h-6 text-emerald-300" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-emerald-200 text-sm">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">How It Works</h2>
            <p className="text-slate-600 mt-2">Simple steps to make a difference</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Take a Photo',
                description: 'Spot garbage? Open the app and snap a quick photo with automatic location capture.',
              },
              {
                step: '02',
                title: 'AI Verification',
                description: 'Our AI verifies the image to ensure accurate reports and prevent spam.',
              },
              {
                step: '03',
                title: 'Earn Rewards',
                description: 'Get points for every verified report and climb the leaderboard!',
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-bold text-emerald-100 absolute -top-4 -left-2">
                  {item.step}
                </div>
                <div className="relative pt-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}