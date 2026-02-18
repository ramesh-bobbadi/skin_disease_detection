import { useState } from 'react';
import { Search, AlertCircle, Info, BookOpen, Pill, Stethoscope, AlertTriangle } from 'lucide-react';

interface DiseaseInfo {
  name: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  symptoms: string[];
  causes: string[];
  treatment: string[];
}

const diseases: DiseaseInfo[] = [
  {
    name: 'Melanocytic Nevus',
    category: 'Benign',
    severity: 'low',
    description: 'Commonly known as a mole, this is a benign growth of melanocytes (pigment-producing cells). Most are harmless but should be monitored for changes.',
    symptoms: [
      'Brown or black spot on skin',
      'Usually round or oval shaped',
      'Well-defined borders',
      'Uniform color'
    ],
    causes: [
      'Genetic factors',
      'Sun exposure',
      'Hormonal changes during puberty or pregnancy'
    ],
    treatment: [
      'Regular monitoring (ABCDE rule)',
      'Surgical removal if atypical or concerning',
      'Biopsy if changes observed'
    ]
  },
  {
    name: 'Actinic Keratosis',
    category: 'Precancerous',
    severity: 'medium',
    description: 'Rough, scaly patches on sun-exposed skin. Considered precancerous as they can develop into squamous cell carcinoma if left untreated.',
    symptoms: [
      'Rough, dry, or scaly patch',
      'Flat to slightly raised',
      'Pink, red, or brown coloring',
      'Itching or burning sensation'
    ],
    causes: [
      'Prolonged sun exposure',
      'Tanning beds',
      'Fair skin, light hair',
      'Weakened immune system'
    ],
    treatment: [
      'Cryotherapy (freezing)',
      'Topical medications (5-FU, imiquimod)',
      'Photodynamic therapy',
      'Chemical peels'
    ]
  },
  {
    name: 'Seborrheic Keratosis',
    category: 'Benign',
    severity: 'low',
    description: 'Common non-cancerous skin growth that appears waxy and raised. Often called "barnacles of aging" as they\'re more common in older adults.',
    symptoms: [
      'Waxy, raised appearance',
      'Brown, black, or tan color',
      'Slightly elevated or flat',
      'Round or oval shape'
    ],
    causes: [
      'Aging process',
      'Genetic predisposition',
      'Sun exposure (possibly)'
    ],
    treatment: [
      'No treatment necessary',
      'Cryotherapy for cosmetic removal',
      'Curettage or electrosurgery',
      'Laser removal'
    ]
  },
  {
    name: 'Basal Cell Carcinoma',
    category: 'Malignant',
    severity: 'high',
    description: 'The most common form of skin cancer. It rarely spreads but can cause local tissue damage if left untreated.',
    symptoms: [
      'Pearly or waxy bump',
      'Flat, flesh-colored or brown lesion',
      'Bleeding or scabbing sore',
      'Pink growth with raised edges'
    ],
    causes: [
      'Chronic sun exposure',
      'Tanning beds',
      'Radiation therapy',
      'Fair skin and light eyes'
    ],
    treatment: [
      'Surgical excision',
      'Mohs surgery',
      'Topical medications',
      'Radiation therapy'
    ]
  },
  {
    name: 'Melanoma',
    category: 'Malignant',
    severity: 'high',
    description: 'The most serious type of skin cancer. Develops in melanocytes and can spread to other parts of the body if not caught early.',
    symptoms: [
      'Asymmetrical mole',
      'Irregular borders',
      'Multiple colors',
      'Diameter larger than 6mm',
      'Evolving size, shape, or color'
    ],
    causes: [
      'UV radiation exposure',
      'Multiple moles',
      'Fair skin',
      'Family history',
      'Weakened immune system'
    ],
    treatment: [
      'Surgical removal',
      'Immunotherapy',
      'Targeted therapy',
      'Chemotherapy',
      'Radiation therapy'
    ]
  },
  {
    name: 'Psoriasis',
    category: 'Inflammatory',
    severity: 'medium',
    description: 'A chronic autoimmune condition causing rapid skin cell buildup, resulting in scaling and inflammation.',
    symptoms: [
      'Red patches with silvery scales',
      'Dry, cracked skin',
      'Itching or burning',
      'Thickened or ridged nails'
    ],
    causes: [
      'Immune system dysfunction',
      'Genetic factors',
      'Stress triggers',
      'Infections',
      'Certain medications'
    ],
    treatment: [
      'Topical corticosteroids',
      'Vitamin D analogues',
      'Phototherapy',
      'Systemic medications',
      'Biologic drugs'
    ]
  },
  {
    name: 'Eczema (Atopic Dermatitis)',
    category: 'Inflammatory',
    severity: 'low',
    description: 'A chronic condition causing inflamed, itchy, cracked skin. Often begins in childhood and can persist into adulthood.',
    symptoms: [
      'Itchy, dry skin',
      'Red or brownish patches',
      'Small raised bumps',
      'Cracked, scaly skin',
      'Sensitive, swollen skin'
    ],
    causes: [
      'Genetic factors',
      'Immune system irregularities',
      'Environmental triggers',
      'Allergens',
      'Stress'
    ],
    treatment: [
      'Moisturizers and emollients',
      'Topical corticosteroids',
      'Antihistamines',
      'Avoiding triggers',
      'Phototherapy'
    ]
  },
  {
    name: 'Acne Vulgaris',
    category: 'Inflammatory',
    severity: 'low',
    description: 'Common skin condition occurring when hair follicles become clogged with oil and dead skin cells, causing pimples and inflammation.',
    symptoms: [
      'Whiteheads and blackheads',
      'Papules (small red bumps)',
      'Pustules (pimples with pus)',
      'Cysts or nodules',
      'Scarring'
    ],
    causes: [
      'Excess oil production',
      'Clogged hair follicles',
      'Bacteria',
      'Hormonal changes',
      'Certain medications'
    ],
    treatment: [
      'Topical retinoids',
      'Benzoyl peroxide',
      'Antibiotics',
      'Oral contraceptives',
      'Isotretinoin for severe cases'
    ]
  }
];

export function DiseaseLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(diseases.map(d => d.category)))];

  const filteredDiseases = diseases.filter(disease => {
    const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         disease.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || disease.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getSeverityBadge = (severity: string) => {
    const colors = {
      low: 'bg-green-100 text-green-800 border-green-200',
      medium: 'bg-amber-100 text-amber-800 border-amber-200',
      high: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[severity as keyof typeof colors] || colors.low;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Benign':
        return <BookOpen className="w-4 h-4" />;
      case 'Precancerous':
        return <AlertTriangle className="w-4 h-4" />;
      case 'Malignant':
        return <AlertCircle className="w-4 h-4" />;
      case 'Inflammatory':
        return <Stethoscope className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="bg-gradient-to-r from-blue-100 to-cyan-100 border-2 border-blue-200 rounded-2xl p-5 flex gap-4 shadow-md">
        <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
          <Info className="w-5 h-5 text-blue-700" />
        </div>
        <div>
          <h3 className="text-blue-800 mb-1">Educational Resource</h3>
          <p className="text-sm text-blue-700">
            Comprehensive information about common skin conditions. This information is for reference only 
            and does not replace professional medical advice.
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-purple-100">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search skin conditions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border-2 border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-gray-600">
            Showing {filteredDiseases.length} of {diseases.length} conditions
          </span>
          <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-purple-100 to-rose-100 rounded-full border border-purple-200">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span className="text-xs text-gray-700">Verified Information</span>
          </div>
        </div>
      </div>

      {/* Disease Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDiseases.map((disease, index) => (
          <div key={index} className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-purple-100 hover:shadow-2xl transition-all">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-gray-800 mb-3">{disease.name}</h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-gradient-to-r from-purple-100 to-rose-100 text-gray-700 rounded-xl border border-purple-200">
                      {getCategoryIcon(disease.category)}
                      {disease.category}
                    </span>
                    <span className={`text-xs px-3 py-1.5 rounded-xl border ${getSeverityBadge(disease.severity)}`}>
                      {disease.severity} severity
                    </span>
                  </div>
                </div>
                {disease.severity === 'high' && (
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-red-200">
                    <AlertCircle className="w-6 h-6 text-red-500" />
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-6 bg-gradient-to-br from-purple-50 to-rose-50 rounded-2xl p-4 border border-purple-200">{disease.description}</p>

              {/* Symptoms */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-blue-200 rounded-xl flex items-center justify-center">
                    <Stethoscope className="w-4 h-4 text-blue-600" />
                  </div>
                  <h4 className="text-sm text-gray-800">Common Symptoms</h4>
                </div>
                <ul className="space-y-2 pl-10">
                  {disease.symptoms.map((symptom, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></span>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Causes */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-amber-200 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  </div>
                  <h4 className="text-sm text-gray-800">Common Causes</h4>
                </div>
                <ul className="space-y-2 pl-10">
                  {disease.causes.map((cause, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 flex-shrink-0"></span>
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Treatment */}
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-5 border-2 border-green-200">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-green-200 rounded-xl flex items-center justify-center">
                    <Pill className="w-4 h-4 text-green-600" />
                  </div>
                  <h4 className="text-sm text-gray-800">Treatment Options</h4>
                </div>
                <ul className="space-y-2 pl-10">
                  {disease.treatment.map((treatment, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></span>
                      <span>{treatment}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDiseases.length === 0 && (
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-12 text-center border border-purple-100">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-purple-400" />
          </div>
          <h3 className="text-gray-800 mb-2">No Results Found</h3>
          <p className="text-gray-600">No conditions found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
}