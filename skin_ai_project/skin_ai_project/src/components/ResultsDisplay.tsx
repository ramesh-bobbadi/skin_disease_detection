import { DetectionResult } from '../App';
import { AlertCircle, CheckCircle, AlertTriangle, RefreshCw, Loader2, Brain, Sparkles } from 'lucide-react';

interface ResultsDisplayProps {
  image: string;
  results: DetectionResult[] | null;
  isAnalyzing: boolean;
  onReset: () => void;
}

export function ResultsDisplay({ image, results, isAnalyzing, onReset }: ResultsDisplayProps) {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'medium':
        return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'high':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low':
        return 'bg-green-50 border-green-200';
      case 'medium':
        return 'bg-amber-50 border-amber-200';
      case 'high':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 70) return 'bg-green-500';
    if (confidence >= 40) return 'bg-amber-500';
    return 'bg-gray-400';
  };

  return (
    <div className="space-y-6">
      {/* Image Preview */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-purple-100">
        <div className="p-6 border-b border-purple-100 flex justify-between items-center bg-gradient-to-r from-rose-100 to-purple-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-300 to-purple-300 rounded-xl flex items-center justify-center shadow-md">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-gray-800">Analysis Results</h2>
          </div>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 bg-white hover:bg-purple-50 rounded-xl transition-all shadow-sm hover:shadow-md border border-purple-200"
          >
            <RefreshCw className="w-4 h-4" />
            New Analysis
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Uploaded Image */}
            <div className="md:w-1/2">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-purple-100 to-rose-100 shadow-lg border-2 border-purple-200">
                <img
                  src={image}
                  alt="Uploaded skin"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Analysis Status */}
            <div className="md:w-1/2 flex items-center justify-center">
              {isAnalyzing ? (
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-300 to-purple-300 rounded-full animate-pulse"></div>
                    <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                      <Loader2 className="w-12 h-12 text-purple-400 animate-spin" />
                    </div>
                  </div>
                  <h3 className="text-gray-800 mb-2 flex items-center justify-center gap-2">
                    Analyzing Image...
                    <Sparkles className="w-5 h-5 text-rose-400" />
                  </h3>
                  <p className="text-sm text-gray-600 mb-6">
                    AI is processing your image using advanced detection algorithms
                  </p>
                  <div className="space-y-3 bg-gradient-to-br from-purple-50 to-rose-50 rounded-2xl p-6 border border-purple-200">
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      Extracting image features
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-2 h-2 bg-rose-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      Comparing with trained models
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                      Generating confidence scores
                    </div>
                  </div>
                </div>
              ) : results ? (
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-300 to-emerald-300 rounded-full"></div>
                    <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                      <CheckCircle className="w-12 h-12 text-green-500" />
                    </div>
                  </div>
                  <h3 className="text-gray-800 mb-2">Analysis Complete</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {results.length} potential condition{results.length !== 1 ? 's' : ''} detected
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl border border-green-200">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-green-700">Ready to review</span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {results && !isAnalyzing && (
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-purple-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-300 to-purple-300 rounded-xl flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-gray-800">Detected Conditions</h2>
          </div>
          
          <div className="space-y-4">
            {results.map((result, index) => (
              <div
                key={index}
                className={`border-2 rounded-2xl p-6 ${getSeverityColor(result.severity)} hover:shadow-lg transition-all`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      result.severity === 'low' ? 'bg-green-200' :
                      result.severity === 'medium' ? 'bg-amber-200' : 'bg-red-200'
                    }`}>
                      {getSeverityIcon(result.severity)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-800 mb-1">{result.condition}</h3>
                      <p className="text-sm text-gray-600 mb-3">{result.description}</p>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-3xl text-gray-800 mb-1">{result.confidence}%</div>
                    <div className="text-xs text-gray-600">Confidence</div>
                  </div>
                </div>

                {/* Confidence Bar */}
                <div className="mb-4">
                  <div className="h-3 bg-white/60 rounded-full overflow-hidden shadow-inner">
                    <div
                      className={`h-full transition-all rounded-full shadow-sm ${getConfidenceColor(result.confidence)}`}
                      style={{ width: `${result.confidence}%` }}
                    ></div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-white/70 rounded-xl p-4">
                  <h4 className="text-sm text-gray-800 mb-3">Recommendations:</h4>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, recIndex) => (
                      <li key={recIndex} className="text-sm text-gray-700 flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Consultation CTA */}
          <div className="mt-6 bg-gradient-to-br from-purple-100 via-rose-100 to-pink-100 border-2 border-purple-200 rounded-2xl p-6 shadow-md">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-300 to-purple-300 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-800 mb-2">Consult a Professional</h3>
                <p className="text-sm text-gray-700 mb-4">
                  These results are AI-generated predictions for educational purposes only. 
                  For accurate diagnosis and treatment, please consult a board-certified dermatologist.
                </p>
                <button className="px-6 py-3 bg-gradient-to-r from-rose-300 to-purple-300 text-white rounded-xl hover:shadow-lg transition-all shadow-md">
                  Find a Dermatologist
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}