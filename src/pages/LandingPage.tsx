import { Lock, Upload, Clock, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export const LandingPage = ({ onNavigate }: LandingPageProps) => {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent"></div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="animate-fadeInUp">
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl animate-float opacity-90"></div>
                <div className="absolute inset-0 w-32 h-32 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-2xl blur-xl animate-pulse-glow"></div>
                <Lock className="absolute inset-0 m-auto w-16 h-16 text-dark" />
              </div>
            </div>

            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Lock your memories.
              <br />
              Unlock them when time allows.
            </h1>

            <p className="text-xl sm:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto font-light">
              A decentralized digital vault for your stories, powered by blockchain.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onNavigate('create')}
                className="btn-primary flex items-center space-x-2 group"
              >
                <span>Create Your Capsule</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="btn-secondary"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="mt-32 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            <p className="text-gray-500 uppercase tracking-wider text-sm mb-4">Trusted by time travelers</p>
            <div className="flex items-center justify-center space-x-8 text-gray-600">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">1000+</div>
                <div className="text-sm">Capsules Locked</div>
              </div>
              <div className="w-px h-12 bg-gray-700"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">500+</div>
                <div className="text-sm">Users</div>
              </div>
              <div className="w-px h-12 bg-gray-700"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">100%</div>
                <div className="text-sm">Secure</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-6 text-glow">
              How It Works
            </h2>
            <p className="text-xl text-gray-400">Three simple steps to preserve your memories forever</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-hover rounded-2xl p-8 text-center group">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <Upload className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute inset-0 w-20 h-20 bg-cyan-500 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity"></div>
                </div>
              </div>
              <div className="w-8 h-8 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-cyan-400 font-bold">1</span>
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4">Upload Your Memory</h3>
              <p className="text-gray-400">
                Share a photo, letter, or video that holds meaning. Your content is encrypted and stored securely on IPFS.
              </p>
            </div>

            <div className="glass-hover rounded-2xl p-8 text-center group">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <Clock className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute inset-0 w-20 h-20 bg-teal-500 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity"></div>
                </div>
              </div>
              <div className="w-8 h-8 bg-teal-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-teal-400 font-bold">2</span>
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4">Choose Who & When</h3>
              <p className="text-gray-400">
                Select a recipient wallet address and set the unlock date. Your capsule will remain sealed until that moment.
              </p>
            </div>

            <div className="glass-hover rounded-2xl p-8 text-center group">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <Lock className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute inset-0 w-20 h-20 bg-cyan-400 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity"></div>
                </div>
              </div>
              <div className="w-8 h-8 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-cyan-400 font-bold">3</span>
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4">Let Blockchain Guard It</h3>
              <p className="text-gray-400">
                Your memory is locked in a smart contract. No one can access it until time unlocks the vault.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-teal-500/5"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass rounded-3xl p-12 sm:p-16">
            <blockquote className="space-y-6">
              <p className="font-heading text-3xl sm:text-4xl font-light italic text-gray-300">
                "Memories are timeless — now, your vault can be too."
              </p>
              <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-teal-500 mx-auto"></div>
              <p className="text-gray-500">
                Preserve what matters most, protected by the immutability of blockchain
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-heading text-2xl font-bold mb-2">Ready to create your first capsule?</h3>
              <p className="text-gray-400">Start preserving your memories for the future today.</p>
            </div>
            <button
              onClick={() => onNavigate('create')}
              className="btn-primary flex items-center space-x-2 group whitespace-nowrap"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => onNavigate('create')} className="hover:text-cyan-400 transition-colors">Create Capsule</button></li>
                <li><button onClick={() => onNavigate('dashboard')} className="hover:text-cyan-400 transition-colors">Dashboard</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Learn</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => onNavigate('about')} className="hover:text-cyan-400 transition-colors">About</button></li>
                <li><button onClick={() => onNavigate('about')} className="hover:text-cyan-400 transition-colors">FAQ</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Technology</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Blockchain</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">IPFS</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-gray-500">
            <p>&copy; 2024 time capsule. Memories secured by blockchain technology.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
