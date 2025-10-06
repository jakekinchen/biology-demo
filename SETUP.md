# Quick Setup Guide

## Step-by-Step Instructions

### 1. Install Dependencies

Choose your package manager:

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using bun (recommended for speed)
bun install
```

### 2. Get Your Hugging Face Token

1. Go to [https://huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
2. Click "New token"
3. Give it a name (e.g., "RT-DETR App")
4. Select **Read** access
5. Click "Generate a token"
6. Copy the token

### 3. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit the .env file and paste your token
# Replace 'your_huggingface_token_here' with your actual token
```

Your `.env` file should look like:
```
HF_TOKEN=hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### 5. Test the Application

1. Open http://localhost:3000 in your browser
2. Upload a test image (try an image with people, animals, or common objects)
3. Adjust the confidence threshold if needed
4. Click "Detect Objects"
5. View the results with bounding boxes!

## Common Issues

### "HF_TOKEN is not set" Error

- Make sure your `.env` file exists in the root directory
- Check that the token starts with `hf_`
- Restart the dev server after creating/editing `.env`

### Module Not Found Errors

```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Port Already in Use

```bash
# Run on a different port
npm run dev -- -p 3001
```

## Test Images

Try these URLs for quick testing:
- Cat image: http://images.cocodataset.org/val2017/000000039769.jpg
- Street scene: http://images.cocodataset.org/val2017/000000397133.jpg
- Kitchen: http://images.cocodataset.org/val2017/000000006818.jpg

## Next Steps

- Adjust the confidence threshold for different sensitivity levels
- Try different types of images to see what the model can detect
- Check the README.md for more detailed documentation
- Explore the code in `app/`, `components/`, and `lib/` directories

## Support

For issues with:
- **RT-DETRv2 Model**: [Hugging Face Model Page](https://huggingface.co/PekingU/rtdetr_v2_r18vd)
- **API Limits**: Check [Hugging Face Inference API Docs](https://huggingface.co/docs/api-inference/index)
- **Next.js**: [Next.js Documentation](https://nextjs.org/docs)

