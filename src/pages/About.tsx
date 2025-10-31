import { Shield, Database, Lock, CheckCircle, HelpCircle, ArrowRight, Layers, Clock } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export const About = ({ onNavigate }: AboutProps) => {
  const faqs = [
    {
      question: 'What is time capsule?',
      answer: 'time capsule is a decentralized time capsule platform that uses blockchain technology to securely lock your digital memories until a specific date. Your content is encrypted, stored on IPFS, and protected by smart contracts.',
    },
    {
      question: 'How secure are my memories?',
      answer: 'Your memories are extremely secure. Files are encrypted and stored on IPFS (decentralized storage), while access control is managed by immutable smart contracts on the blockchain. No one can access your capsule before the unlock date.',
    },
    {
      question: 'Can I access my capsule before the unlock date?',
      answer: 'No. This is the beauty of blockchain technology. Once a capsule is locked, the smart contract enforces the unlock date. Even you cannot access it early, ensuring true time-locked preservation.',
    },
    {
      question: 'What happens if I lose my wallet?',
      answer: 'Your capsule is tied to the recipient wallet address. If you lose access to that wallet, you won\'t be able to unlock the capsule. Always keep your wallet recovery phrase secure and backed up.',
    },
    {
      question: 'What types of files can I store?',
      answer: 'You can store images, videos, documents, and other digital files up to 100MB. Files are encrypted before being uploaded to ensure privacy.',
    },
    {
      question: 'Are there any fees?',
      answer: 'Creating a capsule requires a small blockchain transaction fee (gas fee) to record the smart contract. There are no platform fees for basic usage.',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-6 text-glow">
            About time capsule
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Preserving your memories with the power of blockchain technology and decentralized storage
          </p>
        </div>

        <section className="mb-20">
          <div className="glass rounded-2xl p-8 sm:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <Shield className="w-8 h-8 text-cyan-400" />
                  <h2 className="font-heading text-3xl font-bold">Why Blockchain?</h2>
                </div>
                <div className="space-y-4 text-gray-400">
                  <p>
                    Traditional digital storage relies on centralized servers that can be hacked,
                    shut down, or altered. Blockchain technology provides a fundamentally different
                    approach.
                  </p>
                  <p>
                    By using smart contracts on the blockchain, your time capsule becomes truly
                    immutable and trustless. No single entity controls access to your memories, and
                    the unlock mechanism is enforced by code, not by people.
                  </p>
                  <p>
                    This means your memories are protected from tampering, censorship, and
                    unauthorized access. Once locked, they stay locked until time itself releases them.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { icon: Lock, title: 'Immutable', desc: 'Cannot be altered or deleted' },
                  { icon: Shield, title: 'Secure', desc: 'Protected by cryptography' },
                  { icon: Database, title: 'Decentralized', desc: 'No single point of failure' },
                  { icon: CheckCircle, title: 'Trustless', desc: 'Code enforces the rules' },
                ].map((feature, index) => (
                  <div key={index} className="glass-hover rounded-xl p-4 flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-400">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400">A technical look at the architecture behind time capsule</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-teal-500 to-cyan-500 hidden lg:block"></div>

            <div className="space-y-12">
              {[
                {
                  step: '01',
                  icon: Database,
                  title: 'File Upload & Encryption',
                  desc: 'Your file is encrypted client-side before leaving your device. The encrypted file is then uploaded to IPFS (InterPlanetary File System), a decentralized storage network.',
                  tech: 'IPFS provides content-addressed storage, meaning files are identified by their cryptographic hash rather than location.',
                },
                {
                  step: '02',
                  icon: Layers,
                  title: 'Smart Contract Creation',
                  desc: 'A smart contract is deployed to the blockchain containing the IPFS hash, recipient address, and unlock timestamp. This contract is immutable once deployed.',
                  tech: 'Written in Solidity, the smart contract enforces access control rules that cannot be bypassed.',
                },
                {
                  step: '03',
                  icon: Clock,
                  title: 'Time-Locked Access',
                  desc: 'The smart contract checks the current timestamp against the unlock date. Access is automatically granted when the time arrives, requiring no manual intervention.',
                  tech: 'Blockchain timestamps ensure accurate, tamper-proof time verification.',
                },
                {
                  step: '04',
                  icon: Lock,
                  title: 'Decryption & Retrieval',
                  desc: 'Once unlocked, the recipient can retrieve the file from IPFS using the stored hash and decrypt it using their private key.',
                  tech: 'End-to-end encryption ensures only the intended recipient can view the content.',
                },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className={`glass rounded-2xl p-8 lg:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'lg:mr-auto' : 'lg:ml-auto'}`}>
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="relative">
                        <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl flex items-center justify-center">
                          <item.icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-dark border-2 border-cyan-400 rounded-full flex items-center justify-center text-xs font-bold text-cyan-400">
                          {item.step}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-gray-400 mb-4">{item.desc}</p>
                        <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-3">
                          <p className="text-sm text-gray-400">{item.tech}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden lg:block absolute top-8 left-1/2 w-8 h-8 -translate-x-1/2">
                    <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-teal-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4">Privacy First</h2>
            <p className="text-gray-400">Your data security is our top priority</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-hover rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">End-to-End Encryption</h3>
              <p className="text-sm text-gray-400">
                Files are encrypted on your device before upload. Only the recipient's private key can decrypt them.
              </p>
            </div>

            <div className="glass-hover rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">Decentralized Storage</h3>
              <p className="text-sm text-gray-400">
                IPFS distributes your data across multiple nodes, eliminating single points of failure.
              </p>
            </div>

            <div className="glass-hover rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">No Data Collection</h3>
              <p className="text-sm text-gray-400">
                We don't store your files or personal information. Everything lives on-chain or on IPFS.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <HelpCircle className="w-8 h-8 text-cyan-400" />
              <h2 className="font-heading text-3xl font-bold">Frequently Asked Questions</h2>
            </div>
            <p className="text-gray-400">Everything you need to know about time capsule</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="glass-hover rounded-xl overflow-hidden group">
                <summary className="p-6 cursor-pointer flex items-center justify-between">
                  <h3 className="font-semibold text-lg pr-4">{faq.question}</h3>
                  <ArrowRight className="w-5 h-5 text-cyan-400 transform group-open:rotate-90 transition-transform flex-shrink-0" />
                </summary>
                <div className="px-6 pb-6 text-gray-400 border-t border-white/10 pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="text-center">
          <div className="glass rounded-2xl p-12">
            <h2 className="font-heading text-3xl font-bold mb-4">Ready to preserve your memories?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Join hundreds of users who trust ChronoCapsule to keep their most precious moments
              safe until the perfect time.
            </p>
            <button
              onClick={() => onNavigate('create')}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Create Your First Capsule</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
