'use client';

import { DetectionResult } from '@/types/detection';
import { getLabelColor, formatConfidence, capitalizeFirst, sortDetectionsByConfidence } from '@/lib/utils';

interface DetectionResultsProps {
  detections: DetectionResult[];
}

export default function DetectionResults({ detections }: DetectionResultsProps) {
  const sortedDetections = sortDetectionsByConfidence(detections);

  if (detections.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <p className="text-yellow-800">
          No objects detected. Try adjusting the confidence threshold or using a different image.
        </p>
      </div>
    );
  }

  const uniqueLabels = new Set(detections.map(d => d.label));

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Detection Summary
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">Total Detections</p>
            <p className="text-3xl font-bold text-blue-600">{detections.length}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">Unique Objects</p>
            <p className="text-3xl font-bold text-green-600">{uniqueLabels.size}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Detected Objects
        </h2>
        <div className="space-y-3">
          {sortedDetections.map((detection, index) => {
            const color = getLabelColor(detection.label);
            return (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <div>
                    <p className="font-semibold text-gray-800">
                      {capitalizeFirst(detection.label)}
                    </p>
                    <p className="text-sm text-gray-500">
                      Position: ({Math.round(detection.box.xmin)}, {Math.round(detection.box.ymin)})
                      {' → '}
                      ({Math.round(detection.box.xmax)}, {Math.round(detection.box.ymax)})
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Confidence</p>
                    <p className="font-bold text-gray-800">
                      {formatConfidence(detection.score)}
                    </p>
                  </div>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${detection.score * 100}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

