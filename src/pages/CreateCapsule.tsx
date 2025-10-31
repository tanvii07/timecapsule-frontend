import { useState } from 'react';
import { Upload, User, Calendar, FileText, Lock, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { CreateCapsuleForm } from '../types/capsule';

interface CreateCapsuleProps {
  onNavigate: (page: string) => void;
}

export const CreateCapsule = ({ onNavigate }: CreateCapsuleProps) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<CreateCapsuleForm>({
    title: '',
    description: '',
    file: null,
    recipient: '',
    unlockDate: '',
  });
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (file: File | null) => {
    setForm({ ...form, file });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const handleSubmit = () => {
    alert('Capsule created successfully! (This is a demo)');
    onNavigate('dashboard');
  };

  const canProceed = () => {
    if (step === 1) return form.file !== null;
    if (step === 2) return form.title.trim() !== '' && form.description.trim() !== '';
    if (step === 3) return form.recipient.trim() !== '' && form.unlockDate !== '';
    return false;
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4 text-glow">
            Create Your Capsule
          </h1>
          <p className="text-xl text-gray-400">
            Preserve a moment in time, sealed by blockchain
          </p>
        </div>

        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step >= num
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-dark'
                      : 'bg-white/5 text-gray-500'
                  }`}
                >
                  {step > num ? <Check className="w-5 h-5" /> : num}
                </div>
                {num < 3 && (
                  <div
                    className={`w-16 h-1 mx-2 ${
                      step > num ? 'bg-gradient-to-r from-cyan-500 to-teal-500' : 'bg-white/10'
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="glass rounded-2xl p-8">
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <Upload className="w-6 h-6 text-cyan-400" />
                  <h2 className="font-heading text-2xl font-semibold">Upload Your Memory</h2>
                </div>

                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                    isDragging
                      ? 'border-cyan-400 bg-cyan-500/10'
                      : 'border-white/20 hover:border-cyan-400/50'
                  }`}
                >
                  {form.file ? (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto">
                        <FileText className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-lg font-medium">{form.file.name}</p>
                      <p className="text-sm text-gray-400">
                        {(form.file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                      <button
                        onClick={() => handleFileChange(null)}
                        className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        Choose different file
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-12 h-12 text-gray-500 mx-auto" />
                      <div>
                        <p className="text-lg mb-2">Drag and drop your file here</p>
                        <p className="text-sm text-gray-400 mb-4">
                          or click to browse
                        </p>
                        <input
                          type="file"
                          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                          className="hidden"
                          id="file-upload"
                        />
                        <label
                          htmlFor="file-upload"
                          className="btn-secondary inline-block cursor-pointer"
                        >
                          Choose File
                        </label>
                      </div>
                      <p className="text-xs text-gray-500">
                        Supports images, videos, documents up to 100MB
                      </p>
                    </div>
                  )}
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4">
                  <p className="text-sm text-gray-300">
                    Your file will be encrypted and stored on IPFS, ensuring it remains
                    tamper-proof and accessible only when unlocked.
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <FileText className="w-6 h-6 text-cyan-400" />
                  <h2 className="font-heading text-2xl font-semibold">Add Details</h2>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Capsule Title</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g., Letter to My Future Self"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe what this memory means to you..."
                    rows={6}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  ></textarea>
                </div>

                <div className="bg-teal-500/5 border border-teal-500/20 rounded-lg p-4">
                  <p className="text-sm text-gray-300">
                    These details help you and the recipient understand the context and
                    significance of this capsule.
                  </p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <Lock className="w-6 h-6 text-cyan-400" />
                  <h2 className="font-heading text-2xl font-semibold">Set Lock Parameters</h2>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>Recipient Wallet Address</span>
                  </label>
                  <input
                    type="text"
                    value={form.recipient}
                    onChange={(e) => setForm({ ...form, recipient: e.target.value })}
                    placeholder="0x..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Only this address will be able to unlock the capsule
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Unlock Date & Time</span>
                  </label>
                  <input
                    type="datetime-local"
                    value={form.unlockDate}
                    onChange={(e) => setForm({ ...form, unlockDate: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    The capsule will remain locked until this moment
                  </p>
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4">
                  <p className="text-sm text-gray-300 mb-2 font-semibold">
                    Once sealed, your memory will remain locked until the chosen time.
                  </p>
                  <p className="text-xs text-gray-400">
                    The blockchain ensures no one, not even you, can access it early.
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div></div>
              )}

              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Lock className="w-4 h-4" />
                  <span>Lock Capsule</span>
                </button>
              )}
            </div>
          </div>

          <div className="glass rounded-2xl p-8">
            <h3 className="font-heading text-xl font-semibold mb-6 flex items-center space-x-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <span>Preview</span>
            </h3>

            <div className="space-y-6">
              <div className="relative aspect-square bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-xl flex items-center justify-center border border-cyan-500/30 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(11,13,16,0.8)_100%)]"></div>
                <div className="relative">
                  <Lock className="w-20 h-20 text-cyan-400 animate-pulse-glow" />
                </div>
                {form.file && (
                  <div className="absolute top-4 right-4">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Title</p>
                  <p className="font-medium">
                    {form.title || 'Untitled Capsule'}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-1">Description</p>
                  <p className="text-sm text-gray-300">
                    {form.description || 'No description yet'}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">File</span>
                    <span className="text-sm font-mono">
                      {form.file ? form.file.name : 'No file selected'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">Recipient</span>
                    <span className="text-xs font-mono">
                      {form.recipient ? `${form.recipient.slice(0, 6)}...${form.recipient.slice(-4)}` : 'Not set'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Unlocks</span>
                    <span className="text-sm">
                      {form.unlockDate
                        ? new Date(form.unlockDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : 'Not set'}
                    </span>
                  </div>
                </div>

                {form.file && form.title && form.description && form.recipient && form.unlockDate && (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-400">Ready to lock</p>
                      <p className="text-xs text-gray-400 mt-1">
                        All details are complete
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
