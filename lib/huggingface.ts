import { HfInference } from '@huggingface/inference';

const HF_TOKEN = process.env.HF_TOKEN;

if (!HF_TOKEN) {
  throw new Error('HF_TOKEN is not set in environment variables');
}

export const hf = new HfInference(HF_TOKEN);

// Object Detection models available on Inference API
export const DETECTION_MODELS = {
  detr_resnet50: 'facebook/detr-resnet-50',
  detr_resnet101: 'facebook/detr-resnet-101',
  yolos_tiny: 'hustvl/yolos-tiny',
} as const;

export const DEFAULT_MODEL = DETECTION_MODELS.detr_resnet50;
export const DEFAULT_THRESHOLD = 0.5;

