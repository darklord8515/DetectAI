import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileImage, FileVideo, Music, X } from 'lucide-react';

interface UploadedFile {
  file: File;
  preview: string | null;
  type: 'image' | 'video' | 'audio';
}

const UploadPage: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const navigate = useNavigate();

  const handleFileSelect = useCallback((file: File) => {
    const fileType = file.type.startsWith('image/') ? 'image' : 
                     file.type.startsWith('video/') ? 'video' : 'audio';
    
    let preview: string | null = null;
    if (fileType === 'image' || fileType === 'video') {
      preview = URL.createObjectURL(file);
    }

    setUploadedFile({ file, preview, type: fileType });
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const removeFile = () => {
    if (uploadedFile?.preview) {
      URL.revokeObjectURL(uploadedFile.preview);
    }
    setUploadedFile(null);
  };

  const analyzeFile = async () => {
    if (!uploadedFile) return;

    setIsUploading(true);
    
    try {
        // Send a POST request to your Python backend
        const response = await fetch('http://localhost:5000/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            // Pass the file's metadata to the backend
            body: JSON.stringify({
                fileName: uploadedFile.file.name,
                type: uploadedFile.type,
                size: uploadedFile.file.size
            }),
        });
        
        if (!response.ok) {
            throw new Error('Backend returned an error.');
        }

        // Get the real, hardcoded result from your backend
        const result = await response.json();
        
        // Use the data from the backend to store the latest result
        localStorage.setItem('latestResult', JSON.stringify({
            fileName: result.input_media,
            result: result.analysis_result.threat_level === 'High' ? 'Deepfake' : 'Real',
            confidence: 100 - result.analysis_result.authenticity_score * 100, // Convert score to confidence
            details: result.analysis_result.detected_anomalies,
            timestamp: new Date().toISOString()
        }));
        
        // Hide the loading state and navigate
        setIsUploading(false);
        navigate('/results');
        
    } catch (error) {
        console.error('Failed to connect to backend:', error);
        setIsUploading(false);
        // Fallback or error handling for the user
        alert('Analysis failed: Could not connect to the backend server.');
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return <FileImage className="w-12 h-12 text-blue-600" />;
      case 'video': return <FileVideo className="w-12 h-12 text-green-600" />;
      case 'audio': return <Music className="w-12 h-12 text-purple-600" />;
      default: return <Upload className="w-12 h-12 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Upload Media for Analysis</h1>
          <p className="text-xl text-gray-600">
            Upload images, videos, or audio files to detect deepfakes and misinformation
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {!uploadedFile ? (
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
            >
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Drop your file here, or click to browse
              </h3>
              <p className="text-gray-600 mb-6">
                Supports images (JPG, PNG), videos (MP4, AVI), and audio files (MP3, WAV)
              </p>
              <input
                type="file"
                accept="image/*,video/*,audio/*"
                onChange={handleFileInput}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
              >
                <Upload className="w-5 h-5 mr-2" />
                Choose File
              </label>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  {getFileIcon(uploadedFile.type)}
                  <div>
                    <h3 className="font-semibold text-gray-900">{uploadedFile.file.name}</h3>
                    <p className="text-gray-600">
                      {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB • {uploadedFile.type}
                    </p>
                  </div>
                </div>
                <button
                  onClick={removeFile}
                  className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {uploadedFile.preview && (
                <div className="text-center">
                  {uploadedFile.type === 'image' ? (
                    <img
                      src={uploadedFile.preview}
                      alt="Preview"
                      className="max-w-md max-h-64 mx-auto rounded-lg shadow-md"
                    />
                  ) : uploadedFile.type === 'video' ? (
                    <video
                      src={uploadedFile.preview}
                      controls
                      className="max-w-md max-h-64 mx-auto rounded-lg shadow-md"
                    />
                  ) : null}
                </div>
              )}

              <div className="text-center">
                <button
                  onClick={analyzeFile}
                  disabled={isUploading}
                  className={`inline-flex items-center px-8 py-4 font-semibold rounded-lg transition-all ${
                    isUploading
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700 hover:scale-105'
                  }`}
                >
                  {isUploading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Now'
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
