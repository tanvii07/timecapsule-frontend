import { useState, useMemo } from 'react';
import { Lock, LockKeyhole, Plus, Calendar, User, Filter } from 'lucide-react';
import { mockCapsules } from '../utils/mockData';
import { Capsule } from '../types/capsule';

interface DashboardProps {
  onNavigate: (page: string, capsuleId?: string) => void;
}

export const Dashboard = ({ onNavigate }: DashboardProps) => {
  const [filter, setFilter] = useState<'all' | 'locked' | 'unlocked'>('all');
  const [capsules] = useState<Capsule[]>(mockCapsules);

  const filteredCapsules = useMemo(() => {
    if (filter === 'all') return capsules;
    return capsules.filter((c) => c.status === filter);
  }, [capsules, filter]);

  const getTimeRemaining = (unlockDate: string) => {
    const now = new Date().getTime();
    const unlock = new Date(unlockDate).getTime();
    const diff = unlock - now;

    if (diff <= 0) return 'Unlocked';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h remaining`;
    return `${hours}h remaining`;
  };

  const getProgress = (unlockDate: string, createdAt: string) => {
    const now = new Date().getTime();
    const created = new Date(createdAt).getTime();
    const unlock = new Date(unlockDate).getTime();
    const total = unlock - created;
    const elapsed = now - created;
    return Math.min(Math.max((elapsed / total) * 100, 0), 100);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-4xl font-bold mb-2 text-glow">My Capsules</h1>
            <p className="text-gray-400">
              {capsules.length} {capsules.length === 1 ? 'capsule' : 'capsules'} total
            </p>
          </div>

          <button
            onClick={() => onNavigate('create')}
            className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Plus className="w-5 h-5" />
            <span>Create Capsule</span>
          </button>
        </div>

        <div className="flex items-center space-x-4 mb-8 overflow-x-auto pb-2">
          <div className="flex items-center space-x-2 text-gray-400">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filter:</span>
          </div>
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
              filter === 'all'
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-dark'
                : 'glass-hover'
            }`}
          >
            All ({capsules.length})
          </button>
          <button
            onClick={() => setFilter('locked')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
              filter === 'locked'
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-dark'
                : 'glass-hover'
            }`}
          >
            Locked ({capsules.filter((c) => c.status === 'locked').length})
          </button>
          <button
            onClick={() => setFilter('unlocked')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
              filter === 'unlocked'
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-dark'
                : 'glass-hover'
            }`}
          >
            Unlocked ({capsules.filter((c) => c.status === 'unlocked').length})
          </button>
        </div>

        {filteredCapsules.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center">
            <Lock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-semibold mb-2">No capsules found</h3>
            <p className="text-gray-400 mb-6">
              {filter === 'all'
                ? 'Create your first capsule to get started'
                : `No ${filter} capsules yet`}
            </p>
            {filter === 'all' && (
              <button
                onClick={() => onNavigate('create')}
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Create Your First Capsule</span>
              </button>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCapsules.map((capsule) => {
              const progress = getProgress(capsule.unlockDate, capsule.createdAt);
              const isUnlocked = capsule.status === 'unlocked';

              return (
                <div
                  key={capsule.id}
                  className="glass-hover rounded-xl overflow-hidden group cursor-pointer"
                  onClick={() => onNavigate('view', capsule.id)}
                >
                  <div className="relative aspect-video bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center border-b border-white/10 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(11,13,16,0.8)_100%)]"></div>
                    <div className="relative">
                      {isUnlocked ? (
                        <LockKeyhole className="w-12 h-12 text-green-400 animate-pulse" />
                      ) : (
                        <Lock className="w-12 h-12 text-cyan-400 animate-pulse-glow" />
                      )}
                    </div>

                    <div className="absolute top-3 right-3">
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          isUnlocked
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        }`}
                      >
                        {isUnlocked ? 'Unlocked' : 'Locked'}
                      </div>
                    </div>

                    {!isUnlocked && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
                      {capsule.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                      {capsule.description}
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2 text-gray-500">
                          <User className="w-4 h-4" />
                          <span>Recipient</span>
                        </div>
                        <span className="font-mono text-xs">
                          {capsule.recipient.slice(0, 6)}...{capsule.recipient.slice(-4)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>Unlock Date</span>
                        </div>
                        <span className="text-xs">
                          {new Date(capsule.unlockDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>

                      {!isUnlocked && (
                        <div className="pt-3 border-t border-white/10">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Time Remaining</span>
                            <span className="text-xs font-semibold text-cyan-400">
                              {getTimeRemaining(capsule.unlockDate)}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      className={`w-full mt-4 py-2 rounded-lg font-medium text-sm transition-all ${
                        isUnlocked
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
                          : 'bg-white/5 text-gray-400 border border-white/10 cursor-default'
                      }`}
                      disabled={!isUnlocked}
                    >
                      {isUnlocked ? 'Open Capsule' : 'Locked'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <button
        onClick={() => onNavigate('create')}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:shadow-[0_0_60px_rgba(0,255,255,0.6)] hover:scale-110 transition-all group"
      >
        <Plus className="w-8 h-8 text-dark group-hover:rotate-90 transition-transform" />
      </button>
    </div>
  );
};
