import { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, Camera, Sun, Focus } from 'lucide-react';

interface ImageUploaderProps {
  onImageUpload: (imageData: string) => void;
}

export function ImageUploader({ onImageUpload }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onImageUpload(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-purple-100">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-rose-200 to-purple-200 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-md">
            <Camera className="w-8 h-8 text-gray-700" />
          </div>
          <h2 className="text-gray-800 mb-2">Upload Skin Image</h2>
          <p className="text-gray-500">
            Upload a clear photo of the affected skin area for analysis
          </p>
        </div>

        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer overflow-hidden ${
            isDragging
              ? 'border-rose-300 bg-gradient-to-br from-rose-50 to-purple-50 scale-105'
              : 'border-purple-200 hover:border-rose-300 hover:bg-gradient-to-br hover:from-purple-50 hover:to-rose-50'
          }`}
        >
          {/* Background Gradient Orbs */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200/30 rounded-full blur-3xl"></div>
          
          <input
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer relative z-10">
            <div className="flex flex-col items-center gap-4">
              <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all ${
                isDragging 
                  ? 'bg-gradient-to-br from-rose-300 to-purple-300 scale-110' 
                  : 'bg-gradient-to-br from-rose-200 to-purple-200'
              }`}>
                {isDragging ? (
                  <ImageIcon className="w-10 h-10 text-white" />
                ) : (
                  <Upload className="w-10 h-10 text-white" />
                )}
              </div>
              <div>
                <p className="text-gray-800 mb-1">
                  {isDragging ? 'Drop image here' : 'Drag and drop your image here'}
                </p>
                <p className="text-sm text-gray-500 mb-3">
                  or click to browse (JPG, PNG, max 10MB)
                </p>
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-rose-300 to-purple-300 text-white rounded-xl shadow-md hover:shadow-lg transition-all">
                  <Upload className="w-4 h-4" />
                  <span className="text-sm">Choose File</span>
                </div>
              </div>
            </div>
          </label>
        </div>

        {/* Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 border border-blue-200 rounded-2xl p-5 hover:shadow-md transition-all">
            <div className="w-10 h-10 bg-blue-200/60 rounded-xl flex items-center justify-center mb-3">
              <Sun className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-sm text-gray-800 mb-2">Good Lighting</h3>
            <p className="text-xs text-gray-600">
              Ensure the area is well-lit with natural or bright light
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 border border-purple-200 rounded-2xl p-5 hover:shadow-md transition-all">
            <div className="w-10 h-10 bg-purple-200/60 rounded-xl flex items-center justify-center mb-3">
              <Focus className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-sm text-gray-800 mb-2">Clear Focus</h3>
            <p className="text-xs text-gray-600">
              Keep the camera steady and focused on the affected area
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 border border-green-200 rounded-2xl p-5 hover:shadow-md transition-all">
            <div className="w-10 h-10 bg-green-200/60 rounded-xl flex items-center justify-center mb-3">
              <Camera className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-sm text-gray-800 mb-2">Close-Up</h3>
            <p className="text-xs text-gray-600">
              Capture a clear close-up showing details of the condition
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}