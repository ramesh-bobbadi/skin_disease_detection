import { useEffect, useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ResultsDisplay } from './components/ResultsDisplay';
import { DiseaseLibrary } from './components/DiseaseLibrary';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { Activity, Info, Sparkles } from 'lucide-react';
import AxiosInstance from './components/Axios';


export interface DetectionResult {
  condition: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high';
  description: string;
  recommendations: string[];
}

export default function App() {
  const [data, setData] = useState([]);
  const [activeTab, setActiveTab] = useState<'detect' | 'library'>('detect');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [results, setResults] = useState<DetectionResult[] | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showHero, setShowHero] = useState(true)  
  
  useEffect(() => {
    AxiosInstance.get('skindiseas/').then((res) => {
      setData(res.data)
      console.log(res.data)
    }).catch((err) => {
      console.error('Error fetching data:', err)
    })
  }, [])
    const handleImageUpload = async (imageData: string) => {
    setUploadedImage(imageData);
    setIsAnalyzing(true);
    setResults(null);
    setShowHero(false);

    // Simulate AI analysis with delay
    setTimeout(() => {
      const mockResults = generateMockResults();
      setResults(mockResults);
      setIsAnalyzing(false);
    }, 2500);
  };

  const generateMockResults = (): DetectionResult[] => {
    const conditions = [
      {
        condition: 'Melanocytic Nevus',
        confidence: 87,
        severity: 'low' as const,
        description: 'A common mole or birthmark. Usually harmless but should be monitored for changes.',
        recommendations: [
          'Monitor for changes in size, shape, or color',
          'Use sunscreen regularly',
          'Schedule annual skin check with dermatologist'
        ]
      },
      {
        condition: 'Seborrheic Keratosis',
        confidence: 12,
        severity: 'low' as const,
        description: 'Benign skin growth that appears as waxy, raised spots.',
        recommendations: [
          'No treatment necessary unless irritated',
          'Can be removed for cosmetic reasons'
        ]
      },
      {
        condition: 'Actinic Keratosis',
        confidence: 8,
        severity: 'medium' as const,
        description: 'Rough, scaly patch caused by sun damage. Precancerous.',
        recommendations: [
          'Consult dermatologist for treatment options',
          'Avoid sun exposure',
          'Regular monitoring required'
        ]
      }
    ];

    // Randomize results slightly
    return conditions
      .map(c => ({
        ...c,
        confidence: Math.max(5, c.confidence + Math.floor(Math.random() * 20 - 10))
      }))
      .sort((a, b) => b.confidence - a.confidence);
  };

  const handleReset = () => {
    setUploadedImage(null);
    setResults(null);
    setIsAnalyzing(false);
    setShowHero(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm border-b border-rose-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-300 to-purple-300 rounded-2xl flex items-center justify-center shadow-md">
                <Activity className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-gray-800">SkinScan AI</h1>
                  <Sparkles className="w-5 h-5 text-rose-400" />
                </div>
                <p className="text-sm text-gray-500">Advanced Skin Disease Detection System</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full border border-green-200">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">AI Model Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex gap-2 bg-white/90 backdrop-blur-md rounded-2xl p-2 shadow-md border border-purple-100">
          <button
            onClick={() => setActiveTab('detect')}
            className={`flex-1 px-6 py-3 rounded-xl transition-all ${
              activeTab === 'detect'
                ? 'bg-gradient-to-r from-rose-200 to-purple-200 text-gray-800 shadow-lg'
                : 'text-gray-600 hover:bg-purple-50'
            }`}
          >
            Detection
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`flex-1 px-6 py-3 rounded-xl transition-all ${
              activeTab === 'library'
                ? 'bg-gradient-to-r from-rose-200 to-purple-200 text-gray-800 shadow-lg'
                : 'text-gray-600 hover:bg-purple-50'
            }`}
          >
            Disease Library
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'detect' ? (
          <div className="space-y-6">
            {/* Hero Section */}
            {showHero && !uploadedImage && <HeroSection />}
            
            {/* Stats */}
            {showHero && !uploadedImage && <StatsSection />}

            {/* Disclaimer */}
            <div className="bg-gradient-to-r from-amber-50 to-peach-50 border-2 border-amber-200 rounded-2xl p-5 flex gap-4 shadow-sm">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Info className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="text-amber-800 mb-1">Medical Disclaimer</h3>
                <p className="text-sm text-amber-700">
                  This is a demonstration tool only. Results are simulated and should NOT be used for medical diagnosis. 
                  Always consult a qualified dermatologist for professional medical advice.
                </p>
              </div>
            </div>

            {!uploadedImage ? (
              <ImageUploader onImageUpload={handleImageUpload} />
            ) : (
              <ResultsDisplay
                image={uploadedImage}
                results={results}
                isAnalyzing={isAnalyzing}
                onReset={handleReset}
              />
            )}
          </div>
        ) : (
          <DiseaseLibrary />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-purple-100 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-rose-300 to-purple-300 rounded-xl flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span className="text-gray-800">SkinScan AI</span>
              </div>
              <p className="text-sm text-gray-500">
                Advanced AI-powered skin disease detection for educational purposes.
              </p>
            </div>
            <div>
              <h4 className="text-gray-800 mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-rose-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-800 mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-rose-400 transition-colors">Find a Dermatologist</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">Skin Health Tips</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">FAQs</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-purple-100 text-center">
            <p className="text-sm text-gray-500">
              © 2025 SkinScan AI. Demonstration project - Not intended for medical use.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}