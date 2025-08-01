import axios from 'axios';
import 'dotenv/config';

// Validate environment variables
const validateEnvVars = () => {
  const apiKey = process.env.STOCKX_API_KEY;
  const apiHost = process.env.STOCKX_API_HOST;
  
  if (!apiKey) {
    throw new Error('STOCKX_API_KEY not found in environment variables');
  }
  
  if (!apiHost) {
    throw new Error('STOCKX_API_HOST not found in environment variables');
  }
  
  return { apiKey, apiHost };
};

// Get environment variables
const { apiKey, apiHost } = validateEnvVars();

/**
 * Configured axios instance for StockX API
 * Uses RapidAPI headers and base configuration
 */
const stockxClient = axios.create({
  baseURL: `https://${apiHost}`,
  headers: {
    'X-RapidAPI-Key': apiKey,
    'X-RapidAPI-Host': apiHost,
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 second timeout
});

/**
 * Search for products on StockX
 * @param {string} query - Search query
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} - Search results
 */
export const searchProducts = async (query, options = {}) => {
  try {
    const response = await stockxClient.get('/search', {
      params: {
        q: query,
        ...options
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error searching StockX products:', error.message);
    throw error;
  }
};

/**
 * Get product details by ID
 * @param {string} productId - StockX product ID
 * @returns {Promise<Object>} - Product details
 */
export const getProductDetails = async (productId) => {
  try {
    const response = await stockxClient.get(`/product/${productId}`);
    return response.data;
  } catch (error) {
    console.error('Error getting product details:', error.message);
    throw error;
  }
};

/**
 * Get product pricing information
 * @param {string} productId - StockX product ID
 * @returns {Promise<Object>} - Pricing data
 */
export const getProductPricing = async (productId) => {
  try {
    const response = await stockxClient.get(`/product/${productId}/pricing`);
    return response.data;
  } catch (error) {
    console.error('Error getting product pricing:', error.message);
    throw error;
  }
};

/**
 * Get trending products
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} - Trending products
 */
export const getTrendingProducts = async (options = {}) => {
  try {
    const response = await stockxClient.get('/trending', {
      params: options
    });
    return response.data;
  } catch (error) {
    console.error('Error getting trending products:', error.message);
    throw error;
  }
};

/**
 * Get product history and sales data
 * @param {string} productId - StockX product ID
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} - Product history
 */
export const getProductHistory = async (productId, options = {}) => {
  try {
    const response = await stockxClient.get(`/product/${productId}/history`, {
      params: options
    });
    return response.data;
  } catch (error) {
    console.error('Error getting product history:', error.message);
    throw error;
  }
};

/**
 * Get product variants (sizes, colors, etc.)
 * @param {string} productId - StockX product ID
 * @returns {Promise<Object>} - Product variants
 */
export const getProductVariants = async (productId) => {
  try {
    const response = await stockxClient.get(`/product/${productId}/variants`);
    return response.data;
  } catch (error) {
    console.error('Error getting product variants:', error.message);
    throw error;
  }
};

/**
 * Search for sneakers specifically
 * @param {string} query - Search query
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} - Sneaker search results
 */
export const searchSneakers = async (query, options = {}) => {
  try {
    const response = await stockxClient.get('/sneakers/search', {
      params: {
        q: query,
        ...options
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error searching sneakers:', error.message);
    throw error;
  }
};

/**
 * Get brand information
 * @param {string} brandName - Brand name
 * @returns {Promise<Object>} - Brand information
 */
export const getBrandInfo = async (brandName) => {
  try {
    const response = await stockxClient.get(`/brand/${brandName}`);
    return response.data;
  } catch (error) {
    console.error('Error getting brand info:', error.message);
    throw error;
  }
};

/**
 * Test the StockX API connection
 * @returns {Promise<boolean>} - True if connection is successful
 */
export const testStockXConnection = async () => {
  try {
    // Test with a simple trending products request
    const response = await stockxClient.get('/trending', {
      params: { limit: 1 }
    });
    
    if (response.status === 200) {
      console.log('StockX API connection successful');
      return true;
    } else {
      console.log('StockX API connection failed');
      return false;
    }
  } catch (error) {
    console.error('StockX API connection failed:', error.message);
    return false;
  }
};

/**
 * Generic request method for custom endpoints
 * @param {string} endpoint - API endpoint
 * @param {Object} options - Request options
 * @returns {Promise<Object>} - Response data
 */
export const makeRequest = async (endpoint, options = {}) => {
  try {
    const response = await stockxClient.request({
      url: endpoint,
      ...options
    });
    return response.data;
  } catch (error) {
    console.error(`Error making request to ${endpoint}:`, error.message);
    throw error;
  }
};

// Export the configured axios instance for direct use
export default stockxClient; 