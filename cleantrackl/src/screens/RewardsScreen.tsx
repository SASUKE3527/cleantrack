import { useEffect, useState } from 'react';
import { Trophy, Star, Medal, Crown, TrendingUp, Users, Gift, X, Sparkles, Target, Flame } from 'lucide-react';
import { cn } from '../utils/cn';

interface RewardsScreenProps {
  onBack: () => void;
}

// Mock user data
const CURRENT_USER = {
  name: 'Eco Warrior',
  points: 150,
  badge: 'Silver Cleaner',
  reports: 12,
  streak: 5,
  nextBadge: 250,
};

// Mock leaderboard
const LEADERBOARD = [
  { rank: 1, name: 'Green Guardian', points: 1250, badge: 'Gold Cleaner', reports: 89 },
  { rank: 2, name: 'Trash Terminator', points: 980, badge: 'Gold Cleaner', reports: 67 },
  { rank: 3, name: 'Eco Warrior', points: 850, badge: 'Silver Cleaner', reports: 54 },
  { rank: 4, name: 'Waste Warrior', points: 720, badge: 'Silver Cleaner', reports: 48 },
  { rank: 5, name: 'Clean Crusader', points: 650, badge: 'Silver Cleaner', reports: 42 },
  { rank: 6, name: 'Planet Protector', points: 540, badge: 'Bronze Cleaner', reports: 35 },
  { rank: 7, name: 'Green Hero', points: 420, badge: 'Bronze Cleaner', reports: 28 },
  { rank: 8, name: 'Eco Enthusiast', points: 310, badge: 'Bronze Cleaner', reports: 21 },
];

// Badges
const BADGES = [
  {
    name: 'Bronze Cleaner',
    icon: Medal,
    color: 'from-amber-600 to-amber-700',
    bgColor: 'bg-amber-100',
    requirement: '0 points',
    description: 'Welcome to the team! Start reporting to earn more.',
    unlocked: true,
  },
  {
    name: 'Silver Cleaner',
    icon: Trophy,
    color: 'from-slate-400 to-slate-500',
    bgColor: 'bg-slate-100',
    requirement: '100 points',
    description: 'You\'re making a real difference! Keep it up.',
    unlocked: true,
  },
  {
    name: 'Gold Cleaner',
    icon: Crown,
    color: 'from-yellow-400 to-yellow-500',
    bgColor: 'bg-yellow-100',
    requirement: '250 points',
    description: 'Elite status achieved! You\'re a cleanup champion.',
    unlocked: false,
  },
  {
    name: 'Platinum Guardian',
    icon: Star,
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-100',
    requirement: '500 points',
    description: 'Legendary environmental hero! Few reach this level.',
    unlocked: false,
  },
];

// Achievements
const ACHIEVEMENTS = [
  { name: 'First Report', description: 'Submit your first garbage report', icon: Target, unlocked: true, points: 10 },
  { name: 'Weekly Warrior', description: 'Report 7 days in a row', icon: Flame, unlocked: true, points: 50 },
  { name: 'Hotspot Hunter', description: 'Report 10 high-severity issues', icon: TrendingUp, unlocked: false, points: 100 },
  { name: 'Community Leader', description: 'Top 10 on leaderboard', icon: Users, unlocked: false, points: 200 },
  { name: 'Photo Pro', description: 'Submit 50 verified photos', icon: Sparkles, unlocked: false, points: 150 },
];

export function RewardsScreen({ onBack }: RewardsScreenProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'badges' | 'leaderboard'>('overview');
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const progress = (CURRENT_USER.points / CURRENT_USER.nextBadge) * 100;

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Rewards & Achievements</h1>
              <p className="text-slate-500">Track your progress and earn badges</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-slate-100 p-1 rounded-xl w-fit">
          {(['overview', 'badges', 'leaderboard'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-medium transition-all capitalize",
                activeTab === tab
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* User Stats Card */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Trophy className="w-10 h-10" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{CURRENT_USER.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <Medal className="w-4 h-4" />
                      <span className="text-emerald-100">{CURRENT_USER.badge}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold">{CURRENT_USER.points}</div>
                  <div className="text-emerald-100">points</div>
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-emerald-100">Progress to Gold Cleaner</span>
                  <span className="text-sm font-medium">{CURRENT_USER.points} / {CURRENT_USER.nextBadge}</span>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-1000"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-emerald-200 mt-2">
                  {CURRENT_USER.nextBadge - CURRENT_USER.points} more points to unlock Gold Cleaner badge!
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold">{CURRENT_USER.reports}</div>
                  <div className="text-xs text-emerald-200">Reports</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold">{CURRENT_USER.streak}</div>
                  <div className="text-xs text-emerald-200">Day Streak</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold">#{LEADERBOARD.findIndex(u => u.name === CURRENT_USER.name) + 1 || '-'}</div>
                  <div className="text-xs text-emerald-200">Rank</div>
                </div>
              </div>
            </div>

            {/* Recent Achievements */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Recent Achievements
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {ACHIEVEMENTS.filter(a => a.unlocked).slice(0, 4).map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div
                      key={achievement.name}
                      className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100"
                    >
                      <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900">{achievement.name}</h4>
                        <p className="text-sm text-slate-600">{achievement.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-emerald-600">+{achievement.points}</span>
                        <p className="text-xs text-slate-500">points</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'badges' && (
          <div className="grid md:grid-cols-2 gap-6">
            {BADGES.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.name}
                  className={cn(
                    "relative p-6 rounded-2xl border-2 transition-all",
                    badge.unlocked
                      ? "bg-white border-slate-100"
                      : "bg-slate-50 border-slate-200 opacity-60"
                  )}
                  style={{
                    transform: animate ? 'translateY(0)' : 'translateY(20px)',
                    opacity: animate ? 1 : 0,
                    transition: `all 0.5s ease ${index * 0.1}s`,
                  }}
                >
                  {badge.unlocked && (
                    <div className="absolute top-4 right-4">
                      <div className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
                        Unlocked
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br",
                      badge.color
                    )}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900">{badge.name}</h3>
                      <p className="text-sm text-slate-600 mt-1">{badge.description}</p>
                      <div className="flex items-center gap-2 mt-3">
                        <Gift className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-500">Required: {badge.requirement}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-500" />
                Top Contributors
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              {LEADERBOARD.map((user, index) => (
                <div
                  key={user.name}
                  className={cn(
                    "flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors",
                    user.name === CURRENT_USER.name && "bg-emerald-50/50"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg",
                    index === 0 ? "bg-amber-100 text-amber-700" :
                    index === 1 ? "bg-slate-200 text-slate-700" :
                    index === 2 ? "bg-orange-100 text-orange-700" :
                    "bg-slate-100 text-slate-600"
                  )}>
                    {user.rank}
                  </div>
                  
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900">{user.name}</span>
                      {index < 3 && <Crown className="w-4 h-4 text-amber-500" />}
                    </div>
                    <span className="text-sm text-slate-500">{user.badge}</span>
                  </div>
                  
                  <div className="text-right">
                    <div className="font-bold text-slate-900">{user.points.toLocaleString()}</div>
                    <div className="text-xs text-slate-500">{user.reports} reports</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}