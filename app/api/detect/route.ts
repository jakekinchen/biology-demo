import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_MODEL, DEFAULT_THRESHOLD } from '@/lib/huggingface';
import { DetectionResponse, HuggingFaceDetection } from '@/types/detection';
import sharp from 'sharp';

const HF_TOKEN = process.env.HF_TOKEN;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File;
    const threshold = parseFloat(formData.get('threshold') as string) || DEFAULT_THRESHOLD;
    const model = (formData.get('model') as string) || DEFAULT_MODEL;

    if (!image) {
      return NextResponse.json(
        { success: false, error: 'No image provided' },
        { status: 400 }
      );
    }

    if (!HF_TOKEN) {
      return NextResponse.json(
        { success: false, error: 'HF_TOKEN not configured' },
        { status: 500 }
      );
    }

    // Convert image to buffer
    const imageBuffer = await image.arrayBuffer();
    const buffer = Buffer.from(imageBuffer);
    
    // Get image dimensions using sharp (Node.js compatible)
    const metadata = await sharp(buffer).metadata();
    const imageWidth = metadata.width || 0;
    const imageHeight = metadata.height || 0;

    // Determine the correct Content-Type based on image format
    let contentType = 'image/jpeg'; // default
    if (image.type === 'image/png') {
      contentType = 'image/png';
    } else if (image.type === 'image/webp') {
      contentType = 'image/webp';
    } else if (image.type === 'image/gif') {
      contentType = 'image/gif';
    } else if (image.type === 'image/bmp') {
      contentType = 'image/bmp';
    } else if (image.type === 'image/tiff') {
      contentType = 'image/tiff';
    }

    // Call Hugging Face Inference API directly with fetch
    console.log('Calling HF API with model:', model);
    console.log('Image size:', buffer.length, 'bytes');
    console.log('Image dimensions:', imageWidth, 'x', imageHeight);
    console.log('Content-Type:', contentType);
    
    const apiResponse = await fetch(
      `https://api-inference.huggingface.co/models/${model}`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HF_TOKEN}`,
          'Content-Type': contentType,
        },
        body: buffer,
      }
    );

    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      console.error('HF API error response:', errorText);
      throw new Error(`HF API error: ${apiResponse.status} - ${errorText}`);
    }

    const result = await apiResponse.json();
    console.log('HF API response received:', result);

    // Filter by threshold and format results
    const detections = (result as HuggingFaceDetection[])
      .filter(detection => detection.score >= threshold)
      .map(detection => ({
        score: detection.score,
        label: detection.label,
        box: {
          xmin: detection.box.xmin,
          ymin: detection.box.ymin,
          xmax: detection.box.xmax,
          ymax: detection.box.ymax,
        },
      }));

    const response: DetectionResponse = {
      success: true,
      detections,
      imageWidth,
      imageHeight,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Detection error:', error);
    
    // Log more details about the error
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    
    // Check if it's an HF API error with more details
    if (error && typeof error === 'object' && 'cause' in error) {
      console.error('Error cause:', error.cause);
    }
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to process image',
      },
      { status: 500 }
    );
  }
}

