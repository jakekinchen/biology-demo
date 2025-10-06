'use client';

import { useEffect, useRef } from 'react';
import { DetectionResult } from '@/types/detection';
import { getLabelColor, formatConfidence, capitalizeFirst } from '@/lib/utils';

interface DetectionCanvasProps {
  imageUrl: string;
  detections: DetectionResult[];
  imageWidth: number;
  imageHeight: number;
}

export default function DetectionCanvas({
  imageUrl,
  detections,
  imageWidth,
  imageHeight,
}: DetectionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = imageUrl;

    img.onload = () => {
      // Calculate scaling to fit container while maintaining aspect ratio
      const containerWidth = container.clientWidth;
      const maxHeight = 600;
      const scale = Math.min(
        containerWidth / imageWidth,
        maxHeight / imageHeight
      );

      const displayWidth = imageWidth * scale;
      const displayHeight = imageHeight * scale;

      canvas.width = displayWidth;
      canvas.height = displayHeight;

      // Draw image
      ctx.drawImage(img, 0, 0, displayWidth, displayHeight);

      // Draw bounding boxes
      detections.forEach((detection) => {
        const color = getLabelColor(detection.label);
        const scaleX = displayWidth / imageWidth;
        const scaleY = displayHeight / imageHeight;

        const x = detection.box.xmin * scaleX;
        const y = detection.box.ymin * scaleY;
        const width = (detection.box.xmax - detection.box.xmin) * scaleX;
        const height = (detection.box.ymax - detection.box.ymin) * scaleY;

        // Draw box
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, width, height);

        // Draw label background
        const label = `${capitalizeFirst(detection.label)} ${formatConfidence(detection.score)}`;
        ctx.font = 'bold 14px Inter, system-ui, sans-serif';
        const textMetrics = ctx.measureText(label);
        const textHeight = 20;
        const padding = 4;

        ctx.fillStyle = color;
        ctx.fillRect(
          x,
          y - textHeight - padding,
          textMetrics.width + padding * 2,
          textHeight + padding
        );

        // Draw label text
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(label, x + padding, y - padding - 4);
      });
    };
  }, [imageUrl, detections, imageWidth, imageHeight]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        className="w-full rounded-lg shadow-lg border border-gray-200"
      />
    </div>
  );
}

