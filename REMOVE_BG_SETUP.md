# Remove.bg API Setup Guide

This guide explains how to set up and use the Remove.bg API for background removal in your Swaggy project.

## Setup Steps

### 1. Environment Variables
The `REMOVE_BG_API_KEY` has been added to your `.env` file:
```
REMOVE_BG_API_KEY=yXoFtAGna8BBFkJ7Z75RBTCo
```

### 2. Dependencies Installed
- `axios`: HTTP client for making API requests

### 3. Files Created
- `utils/removeBg.js`: Main background removal functions
- `utils/removeBgExample.js`: Example usage functions

## API Functions

### `removeBackground(imageUrl, options)`
Removes background from an image URL.

**Parameters:**
- `imageUrl` (string): URL of the image to process
- `options` (object, optional):
  - `format` (string): Output format ('auto', 'png', 'jpg', 'zip')
  - `type` (string): Type of image ('auto', 'person', 'product', 'car')
  - `returnBase64` (boolean): Whether to return base64 instead of URL

**Returns:** Promise<string> - URL or base64 of the processed image

### `removeBackgroundFromBase64(base64Image, options)`
Removes background from a base64 encoded image.

**Parameters:**
- `base64Image` (string): Base64 encoded image data
- `options` (object, optional): Same as above

**Returns:** Promise<string> - Base64 of the processed image

### `testRemoveBgConnection()`
Tests the API connection and validates the API key.

**Returns:** Promise<boolean> - True if connection is successful

## Usage Examples

### Basic Usage
```javascript
import { removeBackground } from './utils/removeBg.js';

// Remove background from image URL
const result = await removeBackground('https://example.com/image.jpg');
console.log('Processed image URL:', result);
```

### With Options
```javascript
import { removeBackground } from './utils/removeBg.js';

// Remove background with specific options
const result = await removeBackground('https://example.com/image.jpg', {
  format: 'png',
  type: 'person',
  returnBase64: true
});
console.log('Processed image base64:', result);
```

### Base64 Image Processing
```javascript
import { removeBackgroundFromBase64 } from './utils/removeBg.js';

// Process base64 image
const base64Image = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...';
const result = await removeBackgroundFromBase64(base64Image, {
  format: 'png',
  type: 'product'
});
```

### Test Connection
```javascript
import { testRemoveBgConnection } from './utils/removeBg.js';

// Test API connection
const isConnected = await testRemoveBgConnection();
console.log('API connection status:', isConnected);
```

## Image Types

The API supports different image types for better results:

- **auto**: Automatically detects the best type
- **person**: Optimized for people/portraits
- **product**: Optimized for product photography
- **car**: Optimized for car photography

## Output Formats

- **auto**: Automatically chooses the best format
- **png**: PNG format with transparency
- **jpg**: JPEG format (no transparency)
- **zip**: ZIP archive with multiple formats

## Error Handling

The functions include comprehensive error handling:

```javascript
try {
  const result = await removeBackground(imageUrl);
  console.log('Success:', result);
} catch (error) {
  console.error('Error:', error.message);
  // Handle specific API errors
  if (error.message.includes('Remove.bg API Error')) {
    // Handle API-specific errors
  }
}
```

## Rate Limits

Remove.bg API has rate limits:
- Free tier: 50 images per month
- Paid tiers: Higher limits based on plan

## Security Notes
- The API key is loaded from environment variables
- The `.env` file is in `.gitignore` to prevent exposure
- Never share your API key publicly

## Testing

To test the integration:
```javascript
import { testRemoveBgConnection } from './utils/removeBg.js';

const isWorking = await testRemoveBgConnection();
if (isWorking) {
  console.log('Remove.bg API is ready to use!');
} else {
  console.log('Check your API key and internet connection');
}
``` 