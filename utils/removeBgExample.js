import { 
  removeBackground, 
  removeBackgroundFromBase64, 
  testRemoveBgConnection 
} from './removeBg.js';

/**
 * Example: Remove background from an image URL
 */
export const exampleRemoveBackgroundFromUrl = async () => {
  try {
    const imageUrl = 'https://example.com/your-image.jpg';
    
    // Basic usage - returns URL
    const resultUrl = await removeBackground(imageUrl);
    console.log('Processed image URL:', resultUrl);
    
    // With options - returns base64
    const resultBase64 = await removeBackground(imageUrl, {
      format: 'png',
      type: 'person',
      returnBase64: true
    });
    console.log('Processed image base64:', resultBase64.substring(0, 50) + '...');
    
    return resultUrl;
  } catch (error) {
    console.error('Error in example:', error.message);
    throw error;
  }
};

/**
 * Example: Remove background from base64 image
 */
export const exampleRemoveBackgroundFromBase64 = async (base64Image) => {
  try {
    const result = await removeBackgroundFromBase64(base64Image, {
      format: 'png',
      type: 'product'
    });
    
    console.log('Base64 result:', result.substring(0, 50) + '...');
    return result;
  } catch (error) {
    console.error('Error processing base64 image:', error.message);
    throw error;
  }
};

/**
 * Example: Process different types of images
 */
export const exampleProcessDifferentTypes = async () => {
  const imageUrl = 'https://example.com/your-image.jpg';
  
  try {
    // Process as person
    const personResult = await removeBackground(imageUrl, {
      type: 'person',
      format: 'png'
    });
    console.log('Person result:', personResult);
    
    // Process as product
    const productResult = await removeBackground(imageUrl, {
      type: 'product',
      format: 'png'
    });
    console.log('Product result:', productResult);
    
    // Process as car
    const carResult = await removeBackground(imageUrl, {
      type: 'car',
      format: 'png'
    });
    console.log('Car result:', carResult);
    
    return { personResult, productResult, carResult };
  } catch (error) {
    console.error('Error processing different types:', error.message);
    throw error;
  }
};

/**
 * Example: Test API connection
 */
export const exampleTestConnection = async () => {
  const isConnected = await testRemoveBgConnection();
  console.log('Remove.bg API connection status:', isConnected);
  return isConnected;
};

// Export the test function for easy access
export { testRemoveBgConnection }; 