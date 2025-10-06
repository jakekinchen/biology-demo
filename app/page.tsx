'use client';

import { useState } from 'react';
import ImageUploader from '@/components/ImageUploader';
import DetectionCanvas from '@/components/DetectionCanvas';
import DetectionResults from '@/components/DetectionResults';
import { DetectionResponse } from '@/types/detection';

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectionResult, setDetectionResult] = useState<DetectionResponse | null>(null);
  const [threshold, setThreshold] = useState(0.5);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File, preview: string) => {
    setSelectedFile(file);
    setPreviewUrl(preview);
    setDetectionResult(null);
    setError(null);
  };

  const handleDetect = async () => {
    if (!selectedFile) return;

    setIsDetecting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('threshold', threshold.toString());

      const response = await fetch('/api/detect', {
        method: 'POST',
        body: formData,
      });

      const data: DetectionResponse = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Detection failed');
      }

      setDetectionResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Detection error:', err);
    } finally {
      setIsDetecting(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setDetectionResult(null);
    setError(null);
    setThreshold(0.5);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            AI Object Detection
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload an image to detect objects in real-time using Facebook's DETR model powered by Hugging Face
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Upload & Controls */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Upload Image
              </h2>
              
              {!previewUrl ? (
                <ImageUploader
                  onImageSelect={handleImageSelect}
                  disabled={isDetecting}
                />
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full rounded-lg border-2 border-gray-200"
                    />
                    <button
                      onClick={handleReset}
                      className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-semibold transition-colors"
                    >
                      ✕ Remove
                    </button>
                  </div>

                  {/* Threshold Control */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Confidence Threshold: {(threshold * 100).toFixed(0)}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={threshold}
                      onChange={(e) => setThreshold(parseFloat(e.target.value))}
                      disabled={isDetecting}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      Lower threshold = more detections (may include false positives)
                    </p>
                  </div>

                  {/* Detect Button */}
                  <button
                    onClick={handleDetect}
                    disabled={isDetecting}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-[1.02] disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg"
                  >
                    {isDetecting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Detecting Objects...
                      </span>
                    ) : (
                      '🔍 Detect Objects'
                    )}
                  </button>
                </div>
              )}

              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600 font-semibold">❌ Error:</p>
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}
            </div>

            {/* Model Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Model Information</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Model:</strong> DETR ResNet-50</p>
                <p><strong>Source:</strong> facebook/detr-resnet-50</p>
                <p><strong>Provider:</strong> Hugging Face Inference API</p>
                <p><strong>Task:</strong> Object Detection (COCO dataset)</p>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {detectionResult && detectionResult.detections && (
              <>
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Detection Results
                  </h2>
                  <DetectionCanvas
                    imageUrl={previewUrl!}
                    detections={detectionResult.detections}
                    imageWidth={detectionResult.imageWidth!}
                    imageHeight={detectionResult.imageHeight!}
                  />
                </div>

                <DetectionResults detections={detectionResult.detections} />
              </>
            )}

            {!detectionResult && !error && previewUrl && !isDetecting && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <div className="text-6xl mb-4">🎯</div>
                <p className="text-lg text-gray-600">
                  Click "Detect Objects" to analyze your image
                </p>
              </div>
            )}

            {!previewUrl && !error && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <div className="text-6xl mb-4">👈</div>
                <p className="text-lg text-gray-600">
                  Upload an image to get started
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>
            Powered by{' '}
            <a
              href="https://huggingface.co/facebook/detr-resnet-50"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-semibold"
            >
              DETR
            </a>
            {' '}&{' '}
            <a
              href="https://huggingface.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-semibold"
            >
              Hugging Face
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

