# Google Cloud Vision API Setup Guide

This guide explains how to set up and use the Google Cloud Vision API for image analysis in your Swaggy project.

## Setup Steps

### 1. Environment Variables
The `GOOGLE_VISION_API_KEY` has been added to your `.env` file:
```
GOOGLE_VISION_API_KEY=your_google_vision_api_key_here
```

### 2. Dependencies Installed
- `@google-cloud/vision`: Official Google Cloud Vision SDK

### 3. Files Created
- `utils/google-vision.js`: Main Vision API functions
- `utils/google-vision-example.js`: Example usage functions

### 4. Service Account Setup (Optional)
If you have a `google-vision.json` service account file, place it in the project root. The client will automatically use it for authentication.

## API Functions

### `detectLabels(imageUrl)`
Detects labels (objects, concepts) in an image.

**Parameters:**
- `imageUrl` (string): URL of the image to analyze

**Returns:** Promise<Array> - Array of detected labels with confidence scores

### `detectText(imageUrl)`
Performs OCR (Optical Character Recognition) on an image.

**Parameters:**
- `imageUrl` (string): URL of the image to analyze

**Returns:** Promise<Array> - Array of detected text blocks with bounding boxes

### `detectFaces(imageUrl)`
Detects faces and analyzes emotions.

**Parameters:**
- `imageUrl` (string): URL of the image to analyze

**Returns:** Promise<Array> - Array of detected faces with emotion analysis

### `detectLandmarks(imageUrl)`
Detects famous landmarks and places.

**Parameters:**
- `imageUrl` (string): URL of the image to analyze

**Returns:** Promise<Array> - Array of detected landmarks

### `detectLogos(imageUrl)`
Detects company logos and brands.

**Parameters:**
- `imageUrl` (string): URL of the image to analyze

**Returns:** Promise<Array> - Array of detected logos

### `analyzeImage(imageUrl)`
Performs comprehensive analysis including all features.

**Parameters:**
- `imageUrl` (string): URL of the image to analyze

**Returns:** Promise<Object> - Object containing all detection results

### `testVisionConnection()`
Tests the Vision API connection.

**Returns:** Promise<boolean> - True if connection is successful

## Usage Examples

### Basic Label Detection
```javascript
import { detectLabels } from './utils/google-vision.js';

const labels = await detectLabels('https://example.com/image.jpg');
console.log('Detected labels:', labels);
// Output: [{ description: 'Clothing', confidence: 0.95 }, ...]
```

### Text Extraction (OCR)
```javascript
import { detectText } from './utils/google-vision.js';

const textBlocks = await detectText('https://example.com/image.jpg');
console.log('Extracted text:', textBlocks);
// Output: [{ text: 'Hello World', bounds: [...] }, ...]
```

### Face and Emotion Analysis
```javascript
import { detectFaces } from './utils/google-vision.js';

const faces = await detectFaces('https://example.com/image.jpg');
console.log('Face analysis:', faces);
// Output: [{ confidence: 0.98, joy: 'LIKELY', ... }, ...]
```

### Brand Detection
```javascript
import { detectLogos } from './utils/google-vision.js';

const logos = await detectLogos('https://example.com/image.jpg');
console.log('Detected brands:', logos);
// Output: [{ description: 'Nike', confidence: 0.92 }, ...]
```

### Comprehensive Analysis
```javascript
import { analyzeImage } from './utils/google-vision.js';

const analysis = await analyzeImage('https://example.com/image.jpg');
console.log('Full analysis:', analysis);
// Output: { labels: [...], text: [...], faces: [...], ... }
```

## Clothing-Specific Analysis

### Detect Clothing Items
```javascript
import { exampleAnalyzeClothing } from './utils/google-vision-example.js';

const clothingItems = await exampleAnalyzeClothing('https://example.com/outfit.jpg');
console.log('Clothing detected:', clothingItems);
```

### Extract Brand Information
```javascript
import { exampleExtractBrands } from './utils/google-vision-example.js';

const brands = await exampleExtractBrands('https://example.com/outfit.jpg');
console.log('Brands found:', brands);
```

## Authentication Methods

The client supports two authentication methods:

### 1. API Key (Current Setup)
- Uses the `GOOGLE_VISION_API_KEY` from environment variables
- Suitable for simple applications
- Limited to 1000 requests per day

### 2. Service Account (Recommended for Production)
- Place `google-vision.json` in the project root
- Provides higher quotas and better security
- Automatically used if available

## Error Handling

```javascript
try {
  const labels = await detectLabels(imageUrl);
  console.log('Success:', labels);
} catch (error) {
  console.error('Vision API Error:', error.message);
  
  if (error.message.includes('quota')) {
    console.log('API quota exceeded');
  } else if (error.message.includes('authentication')) {
    console.log('Authentication failed');
  }
}
```

## Rate Limits

- **API Key**: 1000 requests per day
- **Service Account**: Higher limits based on your Google Cloud project
- **Per-minute limits**: Varies by feature type

## Supported Image Formats

- JPEG
- PNG
- GIF
- BMP
- WEBP
- RAW

## Image Size Limits

- Maximum file size: 10MB
- Maximum image dimensions: 4096 x 4096 pixels

## Security Notes

- API keys are loaded from environment variables
- Service account files should be kept secure
- Never commit API keys or service account files to version control
- The `.env` file is in `.gitignore` to prevent exposure

## Testing

To test the integration:
```javascript
import { testVisionConnection } from './utils/google-vision.js';

const isWorking = await testVisionConnection();
if (isWorking) {
  console.log('Google Cloud Vision API is ready to use!');
} else {
  console.log('Check your API key and internet connection');
}
```

## Cost Considerations

- Label Detection: $1.50 per 1,000 images
- Text Detection: $1.50 per 1,000 images
- Face Detection: $1.50 per 1,000 images
- Landmark Detection: $5.00 per 1,000 images
- Logo Detection: $5.00 per 1,000 images

## Best Practices

1. **Batch Processing**: Use `analyzeImage()` for multiple features
2. **Error Handling**: Always wrap API calls in try-catch blocks
3. **Image Optimization**: Resize large images before processing
4. **Caching**: Cache results for repeated analysis
5. **Monitoring**: Track API usage and costs 