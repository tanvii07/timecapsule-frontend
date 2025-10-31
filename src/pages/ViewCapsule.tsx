import { Lock, LockKeyhole, Calendar, User, FileText, Download, ArrowLeft, Clock } from 'lucide-react';
import { mockCapsules } from '../utils/mockData';

interface ViewCapsuleProps {
  capsuleId?: string;
  onNavigate: (page: string) => void;
}

export const ViewCapsule = ({ capsuleId, onNavigate }: ViewCapsuleProps) => {
  const capsule = mockCapsules.find((c) => c.id === capsuleId) || mockCapsules[0];
  const isUnlocked = capsule.status === 'unlocked';

  const getTimeRemaining = () => {
    const now = new Date().getTime();
    const unlock = new Date(capsule.unlockDate).getTime();
    const diff = unlock - now;

    if (diff <= 0) return null;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return { days, hours, minutes };
  };

  const timeRemaining = getTimeRemaining();

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Dashboard</span>
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="relative aspect-square bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(11,13,16,0.8)_100%)]"></div>

              {!isUnlocked && (
                <>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-cyan-500/20 rounded-full animate-pulse"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-cyan-500/30 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-cyan-500/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                </>
              )}

              <div className="relative z-10">
                {isUnlocked ? (
                  <div className="text-center">
                    <div className="relative inline-block mb-6">
                      <LockKeyhole className="w-32 h-32 text-green-400 animate-pulse" />
                      <div className="absolute inset-0 w-32 h-32 bg-green-400 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                    </div>
                    <div className="glass px-6 py-3 rounded-full inline-block">
                      <p className="font-heading text-lg font-semibold text-green-400">
                        Capsule Unlocked
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="relative inline-block mb-6">
                      <Lock className="w-32 h-32 text-cyan-400 animate-pulse-glow" />
                      <div className="absolute inset-0 w-32 h-32 bg-cyan-400 rounded-full blur-3xl opacity-30 animate-pulse-glow"></div>
                    </div>
                    <div className="glass px-6 py-3 rounded-full inline-block">
                      <p className="font-heading text-lg font-semibold text-cyan-400">
                        Sealed by Time
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="absolute top-6 right-6">
                <div
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    isUnlocked
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  }`}
                >
                  {isUnlocked ? 'Unlocked' : 'Locked'}
                </div>
              </div>
            </div>

            {!isUnlocked && timeRemaining && (
              <div className="glass rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-heading text-lg font-semibold">Time Until Unlock</h3>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">
                      {timeRemaining.days}
                    </div>
                    <div className="text-sm text-gray-500">Days</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">
                      {timeRemaining.hours}
                    </div>
                    <div className="text-sm text-gray-500">Hours</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">
                      {timeRemaining.minutes}
                    </div>
                    <div className="text-sm text-gray-500">Minutes</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="glass rounded-xl p-6">
              <h1 className="font-heading text-3xl font-bold mb-4">{capsule.title}</h1>
              <p className="text-gray-400 leading-relaxed">{capsule.description}</p>
            </div>

            <div className="glass rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-400">Recipient</span>
                </div>
                <span className="font-mono text-sm">
                  {capsule.recipient.slice(0, 8)}...{capsule.recipient.slice(-6)}
                </span>
              </div>

              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-400">Unlock Date</span>
                </div>
                <span className="font-medium">
                  {new Date(capsule.unlockDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>

              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-400">Created</span>
                </div>
                <span className="font-medium">
                  {new Date(capsule.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-400">Storage</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-mono text-gray-500">IPFS</span>
                </div>
              </div>
            </div>

            {isUnlocked ? (
              <div className="space-y-4">
                <button className="w-full btn-primary flex items-center justify-center space-x-2">
                  <Download className="w-5 h-5" />
                  <span>View Memory</span>
                </button>
                <p className="text-xs text-center text-gray-500">
                  This will open your memory from decentralized storage
                </p>
              </div>
            ) : (
              <div className="bg-cyan-500/5 border border-cyan-500/30 rounded-xl p-6">
                <div className="flex items-start space-x-3">
                  <Lock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-2">Your memory awaits the perfect moment.</h4>
                    <p className="text-sm text-gray-400">
                      The blockchain ensures this capsule remains sealed until the unlock date.
                      No one, not even you, can access it early. This is the power of trustless,
                      decentralized technology.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="glass rounded-xl p-6">
              <h3 className="font-heading text-lg font-semibold mb-4">Blockchain Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Contract Address</span>
                  <span className="font-mono text-xs">0x742d...f0bEb</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Token ID</span>
                  <span className="font-mono text-xs">#{capsule.id.padStart(6, '0')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Network</span>
                  <span>Ethereum</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Status</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400">On-chain</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
