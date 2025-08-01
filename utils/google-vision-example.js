import {
  detectLabels,
  detectText,
  detectFaces,
  detectLandmarks,
  detectLogos,
  analyzeImage,
  testVisionConnection
} from './google-vision.js';

/**
 * Example: Detect labels in an image
 */
export const exampleDetectLabels = async (imageUrl) => {
  try {
    const labels = await detectLabels(imageUrl);
    console.log('Detected labels:', labels);
    return labels;
  } catch (error) {
    console.error('Error detecting labels:', error.message);
    throw error;
  }
};

/**
 * Example: Extract text from an image (OCR)
 */
export const exampleDetectText = async (imageUrl) => {
  try {
    const textBlocks = await detectText(imageUrl);
    console.log('Detected text:', textBlocks);
    return textBlocks;
  } catch (error) {
    console.error('Error detecting text:', error.message);
    throw error;
  }
};

/**
 * Example: Detect faces and emotions
 */
export const exampleDetectFaces = async (imageUrl) => {
  try {
    const faces = await detectFaces(imageUrl);
    console.log('Detected faces:', faces);
    return faces;
  } catch (error) {
    console.error('Error detecting faces:', error.message);
    throw error;
  }
};

/**
 * Example: Detect landmarks
 */
export const exampleDetectLandmarks = async (imageUrl) => {
  try {
    const landmarks = await detectLandmarks(imageUrl);
    console.log('Detected landmarks:', landmarks);
    return landmarks;
  } catch (error) {
    console.error('Error detecting landmarks:', error.message);
    throw error;
  }
};

/**
 * Example: Detect logos
 */
export const exampleDetectLogos = async (imageUrl) => {
  try {
    const logos = await detectLogos(imageUrl);
    console.log('Detected logos:', logos);
    return logos;
  } catch (error) {
    console.error('Error detecting logos:', error.message);
    throw error;
  }
};

/**
 * Example: Comprehensive image analysis
 */
export const exampleAnalyzeImage = async (imageUrl) => {
  try {
    const analysis = await analyzeImage(imageUrl);
    console.log('Comprehensive analysis:', analysis);
    return analysis;
  } catch (error) {
    console.error('Error analyzing image:', error.message);
    throw error;
  }
};

/**
 * Example: Analyze clothing items in an image
 */
export const exampleAnalyzeClothing = async (imageUrl) => {
  try {
    const analysis = await analyzeImage(imageUrl);
    
    // Filter for clothing-related labels
    const clothingLabels = analysis.labels.filter(label => 
      label.description.toLowerCase().includes('clothing') ||
      label.description.toLowerCase().includes('shirt') ||
      label.description.toLowerCase().includes('pants') ||
      label.description.toLowerCase().includes('dress') ||
      label.description.toLowerCase().includes('jacket') ||
      label.description.toLowerCase().includes('shoes') ||
      label.description.toLowerCase().includes('hat') ||
      label.description.toLowerCase().includes('accessory')
    );
    
    console.log('Clothing items detected:', clothingLabels);
    return clothingLabels;
  } catch (error) {
    console.error('Error analyzing clothing:', error.message);
    throw error;
  }
};

/**
 * Example: Extract brand information from logos
 */
export const exampleExtractBrands = async (imageUrl) => {
  try {
    const logos = await detectLogos(imageUrl);
    const brands = logos.map(logo => ({
      brand: logo.description,
      confidence: logo.confidence
    }));
    
    console.log('Brands detected:', brands);
    return brands;
  } catch (error) {
    console.error('Error extracting brands:', error.message);
    throw error;
  }
};

/**
 * Example: Test Vision API connection
 */
export const exampleTestConnection = async () => {
  const isConnected = await testVisionConnection();
  console.log('Vision API connection status:', isConnected);
  return isConnected;
};

// Export the test function for easy access
export { testVisionConnection }; 