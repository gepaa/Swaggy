import axios from 'axios';
import 'dotenv/config';

/**
 * Remove background from an image using Remove.bg API
 * @param {string} imageUrl - URL of the image to process
 * @param {Object} options - Additional options for the API
 * @param {string} options.format - Output format ('auto', 'png', 'jpg', 'zip')
 * @param {string} options.type - Type of image ('auto', 'person', 'product', 'car')
 * @param {boolean} options.returnBase64 - Whether to return base64 instead of URL
 * @returns {Promise<string>} - URL or base64 of the processed image
 */
export const removeBackground = async (imageUrl, options = {}) => {
  const {
    format = 'auto',
    type = 'auto',
    returnBase64 = false
  } = options;

  try {
    // Validate API key
    const apiKey = process.env.REMOVE_BG_API_KEY;
    if (!apiKey) {
      throw new Error('REMOVE_BG_API_KEY not found in environment variables');
    }

    // Validate image URL
    if (!imageUrl) {
      throw new Error('Image URL is required');
    }

    // Prepare request data
    const requestData = {
      image_url: imageUrl,
      format: format,
      type: type
    };

    // Make API request
    const response = await axios({
      method: 'post',
      url: 'https://api.remove.bg/v1.0/removebg',
      data: requestData,
      headers: {
        'X-Api-Key': apiKey,
        'Content-Type': 'application/json'
      },
      responseType: returnBase64 ? 'arraybuffer' : 'json'
    });

    if (returnBase64) {
      // Convert array buffer to base64
      const base64 = Buffer.from(response.data).toString('base64');
      return `data:image/png;base64,${base64}`;
    } else {
      // Return the processed image URL
      return response.data.data.result_url;
    }

  } catch (error) {
    console.error('Error removing background:', error.message);
    
    if (error.response) {
      // API error response
      console.error('API Error:', error.response.data);
      throw new Error(`Remove.bg API Error: ${error.response.data.errors?.[0]?.title || error.response.statusText}`);
    }
    
    throw error;
  }
};

/**
 * Remove background from a base64 image
 * @param {string} base64Image - Base64 encoded image data
 * @param {Object} options - Additional options for the API
 * @returns {Promise<string>} - Base64 of the processed image
 */
export const removeBackgroundFromBase64 = async (base64Image, options = {}) => {
  try {
    const apiKey = process.env.REMOVE_BG_API_KEY;
    if (!apiKey) {
      throw new Error('REMOVE_BG_API_KEY not found in environment variables');
    }

    if (!base64Image) {
      throw new Error('Base64 image data is required');
    }

    // Remove data URL prefix if present
    const base64Data = base64Image.replace(/^data:image\/[a-z]+;base64,/, '');

    const {
      format = 'auto',
      type = 'auto'
    } = options;

    const response = await axios({
      method: 'post',
      url: 'https://api.remove.bg/v1.0/removebg',
      data: {
        image_file_b64: base64Data,
        format: format,
        type: type
      },
      headers: {
        'X-Api-Key': apiKey,
        'Content-Type': 'application/json'
      },
      responseType: 'arraybuffer'
    });

    // Convert response to base64
    const resultBase64 = Buffer.from(response.data).toString('base64');
    return `data:image/png;base64,${resultBase64}`;

  } catch (error) {
    console.error('Error removing background from base64:', error.message);
    
    if (error.response) {
      console.error('API Error:', error.response.data);
      throw new Error(`Remove.bg API Error: ${error.response.statusText}`);
    }
    
    throw error;
  }
};

/**
 * Test the Remove.bg API connection
 * @returns {Promise<boolean>} - True if connection is successful
 */
export const testRemoveBgConnection = async () => {
  try {
    const apiKey = process.env.REMOVE_BG_API_KEY;
    if (!apiKey) {
      console.error('REMOVE_BG_API_KEY not found');
      return false;
    }

    // Test with a sample image URL
    const testImageUrl = 'https://www.remove.bg/example.jpg';
    
    const response = await axios({
      method: 'post',
      url: 'https://api.remove.bg/v1.0/removebg',
      data: {
        image_url: testImageUrl,
        format: 'auto'
      },
      headers: {
        'X-Api-Key': apiKey,
        'Content-Type': 'application/json'
      }
    });

    console.log('Remove.bg API connection successful');
    return true;

  } catch (error) {
    if (error.response && error.response.status === 400) {
      // This is expected for the test URL, but it means the API key is valid
      console.log('Remove.bg API key is valid');
      return true;
    }
    
    console.error('Remove.bg API connection failed:', error.message);
    return false;
  }
}; 