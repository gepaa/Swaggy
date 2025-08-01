import vision from '@google-cloud/vision';
import 'dotenv/config';
import fs from 'fs';
import path from 'path';

// Initialize Vision client with different authentication methods
let visionClient;

/**
 * Initialize the Vision client with the best available authentication method
 */
const initializeVisionClient = () => {
  try {
    // First, try to use service account credentials from google-vision.json
    const serviceAccountPath = path.join(process.cwd(), 'google-vision.json');
    
    if (fs.existsSync(serviceAccountPath)) {
      console.log('Using service account credentials from google-vision.json');
      visionClient = new vision.ImageAnnotatorClient({
        keyFilename: serviceAccountPath
      });
    } else {
      // Fallback to API key from environment variables
      const apiKey = process.env.GOOGLE_VISION_API_KEY;
      if (apiKey) {
        console.log('Using API key from environment variables');
        visionClient = new vision.ImageAnnotatorClient({
          apiKey: apiKey
        });
      } else {
        throw new Error('No authentication method found. Please provide either google-vision.json or GOOGLE_VISION_API_KEY');
      }
    }
    
    return visionClient;
  } catch (error) {
    console.error('Error initializing Vision client:', error.message);
    throw error;
  }
};

// Initialize the client
visionClient = initializeVisionClient();

/**
 * Perform label detection on an image
 * @param {string} imageUrl - URL of the image to analyze
 * @returns {Promise<Array>} - Array of detected labels
 */
export const detectLabels = async (imageUrl) => {
  try {
    const [result] = await visionClient.labelDetection(imageUrl);
    const labels = result.labelAnnotations;
    return labels.map(label => ({
      description: label.description,
      confidence: label.score,
      mid: label.mid
    }));
  } catch (error) {
    console.error('Error detecting labels:', error.message);
    throw error;
  }
};

/**
 * Perform text detection (OCR) on an image
 * @param {string} imageUrl - URL of the image to analyze
 * @returns {Promise<Array>} - Array of detected text blocks
 */
export const detectText = async (imageUrl) => {
  try {
    const [result] = await visionClient.textDetection(imageUrl);
    const detections = result.textAnnotations;
    return detections.map(detection => ({
      text: detection.description,
      bounds: detection.boundingPoly?.vertices || []
    }));
  } catch (error) {
    console.error('Error detecting text:', error.message);
    throw error;
  }
};

/**
 * Perform face detection on an image
 * @param {string} imageUrl - URL of the image to analyze
 * @returns {Promise<Array>} - Array of detected faces
 */
export const detectFaces = async (imageUrl) => {
  try {
    const [result] = await visionClient.faceDetection(imageUrl);
    const faces = result.faceAnnotations;
    return faces.map(face => ({
      confidence: face.detectionConfidence,
      joy: face.joyLikelihood,
      sorrow: face.sorrowLikelihood,
      anger: face.angerLikelihood,
      surprise: face.surpriseLikelihood,
      bounds: face.boundingPoly?.vertices || []
    }));
  } catch (error) {
    console.error('Error detecting faces:', error.message);
    throw error;
  }
};

/**
 * Perform landmark detection on an image
 * @param {string} imageUrl - URL of the image to analyze
 * @returns {Promise<Array>} - Array of detected landmarks
 */
export const detectLandmarks = async (imageUrl) => {
  try {
    const [result] = await visionClient.landmarkDetection(imageUrl);
    const landmarks = result.landmarkAnnotations;
    return landmarks.map(landmark => ({
      description: landmark.description,
      confidence: landmark.score,
      bounds: landmark.boundingPoly?.vertices || []
    }));
  } catch (error) {
    console.error('Error detecting landmarks:', error.message);
    throw error;
  }
};

/**
 * Perform logo detection on an image
 * @param {string} imageUrl - URL of the image to analyze
 * @returns {Promise<Array>} - Array of detected logos
 */
export const detectLogos = async (imageUrl) => {
  try {
    const [result] = await visionClient.logoDetection(imageUrl);
    const logos = result.logoAnnotations;
    return logos.map(logo => ({
      description: logo.description,
      confidence: logo.score,
      bounds: logo.boundingPoly?.vertices || []
    }));
  } catch (error) {
    console.error('Error detecting logos:', error.message);
    throw error;
  }
};

/**
 * Perform comprehensive image analysis
 * @param {string} imageUrl - URL of the image to analyze
 * @returns {Promise<Object>} - Object containing all detection results
 */
export const analyzeImage = async (imageUrl) => {
  try {
    const [result] = await visionClient.annotateImage({
      image: { source: { imageUri: imageUrl } },
      features: [
        { type: 'LABEL_DETECTION' },
        { type: 'TEXT_DETECTION' },
        { type: 'FACE_DETECTION' },
        { type: 'LANDMARK_DETECTION' },
        { type: 'LOGO_DETECTION' },
        { type: 'OBJECT_LOCALIZATION' }
      ]
    });

    return {
      labels: result.labelAnnotations?.map(label => ({
        description: label.description,
        confidence: label.score
      })) || [],
      text: result.textAnnotations?.map(text => ({
        text: text.description,
        bounds: text.boundingPoly?.vertices || []
      })) || [],
      faces: result.faceAnnotations?.map(face => ({
        confidence: face.detectionConfidence,
        joy: face.joyLikelihood,
        sorrow: face.sorrowLikelihood,
        anger: face.angerLikelihood,
        surprise: face.surpriseLikelihood
      })) || [],
      landmarks: result.landmarkAnnotations?.map(landmark => ({
        description: landmark.description,
        confidence: landmark.score
      })) || [],
      logos: result.logoAnnotations?.map(logo => ({
        description: logo.description,
        confidence: logo.score
      })) || [],
      objects: result.localizedObjectAnnotations?.map(obj => ({
        name: obj.name,
        confidence: obj.score,
        bounds: obj.boundingPoly?.normalizedVertices || []
      })) || []
    };
  } catch (error) {
    console.error('Error analyzing image:', error.message);
    throw error;
  }
};

/**
 * Test the Vision API connection
 * @returns {Promise<boolean>} - True if connection is successful
 */
export const testVisionConnection = async () => {
  try {
    // Test with a simple image URL
    const testImageUrl = 'https://storage.googleapis.com/cloud-samples-data/vision/face/face_no_surprise.jpg';
    
    const [result] = await visionClient.labelDetection(testImageUrl);
    
    if (result.labelAnnotations && result.labelAnnotations.length > 0) {
      console.log('Google Cloud Vision API connection successful');
      console.log('Sample labels detected:', result.labelAnnotations.slice(0, 3).map(label => label.description));
      return true;
    } else {
      console.log('Vision API connected but no labels detected in test image');
      return true;
    }
  } catch (error) {
    console.error('Google Cloud Vision API connection failed:', error.message);
    return false;
  }
};

// Export the client for direct use
export default visionClient; 