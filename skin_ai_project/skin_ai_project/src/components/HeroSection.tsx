import { Microscope, Shield, Zap, CheckCircle } from 'lucide-react';

export function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-rose-200 via-purple-200 to-blue-200 rounded-3xl shadow-xl">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative px-8 md:px-12 py-16">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/40 backdrop-blur-sm rounded-full mb-6 border border-white/50">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-gray-700">Powered by Advanced AI Technology</span>
          </div>

          <h2 className="text-gray-800 mb-4 leading-tight">
            Early Detection Can Save Lives
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl">
            Upload a photo of your skin condition and receive instant AI-powered analysis. 
            Our advanced algorithms can identify potential skin diseases with high accuracy.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 border border-white/50 hover:bg-white/50 transition-all">
              <div className="w-12 h-12 bg-white/60 rounded-xl flex items-center justify-center mb-3 shadow-sm">
                <Microscope className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-gray-800 mb-2">Advanced AI</h3>
              <p className="text-sm text-gray-600">
                Trained on millions of dermatological images
              </p>
            </div>

            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 border border-white/50 hover:bg-white/50 transition-all">
              <div className="w-12 h-12 bg-white/60 rounded-xl flex items-center justify-center mb-3 shadow-sm">
                <Zap className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-gray-800 mb-2">Instant Results</h3>
              <p className="text-sm text-gray-600">
                Get comprehensive analysis in seconds
              </p>
            </div>

            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 border border-white/50 hover:bg-white/50 transition-all">
              <div className="w-12 h-12 bg-white/60 rounded-xl flex items-center justify-center mb-3 shadow-sm">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-gray-800 mb-2">Privacy First</h3>
              <p className="text-sm text-gray-600">
                Your images are processed securely and privately
              </p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm">8+ Conditions Detected</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm">Educational Purpose</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm">Free to Use</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl"></div>
    </div>
  );
}