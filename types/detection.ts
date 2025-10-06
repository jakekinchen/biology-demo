export interface DetectionResult {
  score: number;
  label: string;
  box: {
    xmin: number;
    ymin: number;
    xmax: number;
    ymax: number;
  };
}

export interface DetectionResponse {
  success: boolean;
  detections?: DetectionResult[];
  error?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export interface HuggingFaceDetection {
  score: number;
  label: string;
  box: {
    xmin: number;
    ymin: number;
    xmax: number;
    ymax: number;
  };
}

