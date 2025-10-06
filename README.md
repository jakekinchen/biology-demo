# RT-DETRv2 Object Detection with Next.js

A modern web application for real-time object detection using RT-DETRv2 model and Hugging Face Inference API.

## Features

- 🎯 **Real-time Object Detection** - Detect objects in images using RT-DETRv2 model
- 🎨 **Modern UI** - Beautiful, responsive interface with Tailwind CSS
- 📊 **Visual Results** - Bounding boxes with color-coded labels and confidence scores
- ⚙️ **Adjustable Threshold** - Control detection sensitivity with an interactive slider
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🖼️ **Multiple Image Formats** - Supports JPEG, PNG, and WebP (up to 10MB)
- 🚀 **Built with Next.js 15** - Latest features and optimizations

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Model**: RT-DETRv2 (PekingU/rtdetr_v2_r18vd)
- **API**: Hugging Face Inference API
- **Runtime**: Node.js

## Prerequisites

- Node.js 18+ or Bun
- Hugging Face account and API token

## Getting Started

### 1. Clone the repository

\`\`\`bash
cd biology-demo
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm install
# or
bun install
\`\`\`

### 3. Set up environment variables

Create a \`.env\` file in the root directory:

\`\`\`bash
cp .env.example .env
\`\`\`

Then edit \`.env\` and add your Hugging Face token:

\`\`\`
HF_TOKEN=your_huggingface_token_here
\`\`\`

**To get your Hugging Face token:**

1. Go to [https://huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
2. Create a new token with **read** access
3. Copy the token and paste it in your \`.env\` file

### 4. Run the development server

\`\`\`bash
npm run dev
# or
bun dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Upload an Image**
   - Drag and drop an image onto the upload area
   - Or click to browse and select an image file
   - Supported formats: JPEG, PNG, WebP (max 10MB)

2. **Adjust Settings**
   - Use the confidence threshold slider to control detection sensitivity
   - Lower threshold = more detections (may include false positives)
   - Higher threshold = fewer, more confident detections

3. **Detect Objects**
   - Click the "Detect Objects" button
   - Wait for the model to process your image
   - View results with bounding boxes and confidence scores

4. **Analyze Results**
   - See all detected objects with color-coded bounding boxes
   - View confidence scores and object positions
   - Check the detection summary for quick insights

## Project Structure

\`\`\`
biology-demo/
├── app/
│   ├── api/
│   │   └── detect/
│   │       └── route.ts          # API endpoint for object detection
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page component
├── components/
│   ├── DetectionCanvas.tsx       # Canvas for drawing bounding boxes
│   ├── DetectionResults.tsx      # Results display component
│   └── ImageUploader.tsx         # Image upload component
├── lib/
│   ├── huggingface.ts            # Hugging Face API client
│   └── utils.ts                  # Utility functions
├── types/
│   └── detection.ts              # TypeScript type definitions
├── .env.example                  # Environment variables template
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
├── tailwind.config.ts            # Tailwind CSS configuration
└── tsconfig.json                 # TypeScript configuration
\`\`\`

## Models

The application uses RT-DETRv2 models from Hugging Face:

- **Default**: `PekingU/rtdetr_v2_r18vd` (faster, lighter)
- **Alternative**: `PekingU/rtdetr_v2_r50vd` (more accurate, slower)

You can change the model in \`lib/huggingface.ts\` if needed.

## API Documentation

### POST /api/detect

Detect objects in an uploaded image.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body:
  - `image` (File): Image file to process
  - `threshold` (string, optional): Detection confidence threshold (0-1, default: 0.5)
  - `model` (string, optional): Model to use (default: rtdetr_v2_r18vd)

**Response:**
\`\`\`json
{
  "success": true,
  "detections": [
    {
      "score": 0.95,
      "label": "cat",
      "box": {
        "xmin": 100,
        "ymin": 50,
        "xmax": 300,
        "ymax": 250
      }
    }
  ],
  "imageWidth": 640,
  "imageHeight": 480
}
\`\`\`

## Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Deployment

This application can be deployed to:

- **Vercel** (recommended) - [Deploy with Vercel](https://vercel.com)
- **Netlify**
- **AWS Amplify**
- **Docker** container

Remember to set the \`HF_TOKEN\` environment variable in your deployment platform.

## Troubleshooting

### "HF_TOKEN is not set" Error

Make sure you have created a \`.env\` file with your Hugging Face token:

\`\`\`
HF_TOKEN=your_token_here
\`\`\`

### Detection is Slow

- The API processes images on Hugging Face's servers
- First request may be slower (cold start)
- Consider using the lighter \`r18vd\` model for faster inference

### No Objects Detected

- Try lowering the confidence threshold
- Ensure the image contains recognizable objects
- Check that the image is clear and well-lit

## Learn More

- [RT-DETRv2 Documentation](https://huggingface.co/docs/transformers/model_doc/rt_detr_v2)
- [Next.js Documentation](https://nextjs.org/docs)
- [Hugging Face Inference API](https://huggingface.co/docs/api-inference/index)
- [Tailwind CSS](https://tailwindcss.com/docs)

## License

MIT

## Credits

- RT-DETRv2 model by PekingU
- Powered by Hugging Face
- Built with Next.js and Tailwind CSS

