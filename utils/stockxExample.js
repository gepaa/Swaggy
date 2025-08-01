import {
  searchProducts,
  getProductDetails,
  getProductPricing,
  getTrendingProducts,
  searchSneakers,
  getBrandInfo,
  testStockXConnection
} from './stockxClient.js';

/**
 * Example: Search for products
 */
export const exampleSearchProducts = async (query) => {
  try {
    const results = await searchProducts(query, {
      limit: 10,
      page: 1
    });
    
    console.log(`Found ${results.length} products for "${query}"`);
    return results;
  } catch (error) {
    console.error('Error searching products:', error.message);
    throw error;
  }
};

/**
 * Example: Get product details and pricing
 */
export const exampleGetProductInfo = async (productId) => {
  try {
    // Get product details
    const details = await getProductDetails(productId);
    console.log('Product details:', details);
    
    // Get pricing information
    const pricing = await getProductPricing(productId);
    console.log('Product pricing:', pricing);
    
    return { details, pricing };
  } catch (error) {
    console.error('Error getting product info:', error.message);
    throw error;
  }
};

/**
 * Example: Get trending products
 */
export const exampleGetTrending = async () => {
  try {
    const trending = await getTrendingProducts({
      limit: 20,
      category: 'sneakers'
    });
    
    console.log(`Found ${trending.length} trending products`);
    return trending;
  } catch (error) {
    console.error('Error getting trending products:', error.message);
    throw error;
  }
};

/**
 * Example: Search for specific sneakers
 */
export const exampleSearchSneakers = async (query) => {
  try {
    const sneakers = await searchSneakers(query, {
      limit: 15,
      sort: 'relevance'
    });
    
    console.log(`Found ${sneakers.length} sneakers for "${query}"`);
    return sneakers;
  } catch (error) {
    console.error('Error searching sneakers:', error.message);
    throw error;
  }
};

/**
 * Example: Get brand information
 */
export const exampleGetBrandInfo = async (brandName) => {
  try {
    const brandInfo = await getBrandInfo(brandName);
    console.log(`Brand info for ${brandName}:`, brandInfo);
    return brandInfo;
  } catch (error) {
    console.error('Error getting brand info:', error.message);
    throw error;
  }
};

/**
 * Example: Search for popular sneaker models
 */
export const exampleSearchPopularSneakers = async () => {
  const popularModels = [
    'Air Jordan 1',
    'Nike Air Force 1',
    'Adidas Yeezy',
    'Nike Dunk',
    'Converse Chuck Taylor'
  ];
  
  try {
    const results = {};
    
    for (const model of popularModels) {
      const searchResults = await searchSneakers(model, { limit: 5 });
      results[model] = searchResults;
      console.log(`Found ${searchResults.length} results for ${model}`);
    }
    
    return results;
  } catch (error) {
    console.error('Error searching popular sneakers:', error.message);
    throw error;
  }
};

/**
 * Example: Get product with pricing analysis
 */
export const exampleGetProductWithPricing = async (productId) => {
  try {
    const [details, pricing] = await Promise.all([
      getProductDetails(productId),
      getProductPricing(productId)
    ]);
    
    // Analyze pricing data
    const pricingAnalysis = {
      productId,
      name: details.name,
      brand: details.brand,
      currentPrice: pricing.currentPrice,
      retailPrice: pricing.retailPrice,
      priceDifference: pricing.currentPrice - pricing.retailPrice,
      pricePercentage: ((pricing.currentPrice - pricing.retailPrice) / pricing.retailPrice) * 100
    };
    
    console.log('Pricing analysis:', pricingAnalysis);
    return { details, pricing, analysis: pricingAnalysis };
  } catch (error) {
    console.error('Error getting product with pricing:', error.message);
    throw error;
  }
};

/**
 * Example: Search for clothing items
 */
export const exampleSearchClothing = async (query) => {
  try {
    const clothing = await searchProducts(query, {
      limit: 10,
      category: 'clothing'
    });
    
    console.log(`Found ${clothing.length} clothing items for "${query}"`);
    return clothing;
  } catch (error) {
    console.error('Error searching clothing:', error.message);
    throw error;
  }
};

/**
 * Example: Test StockX API connection
 */
export const exampleTestConnection = async () => {
  const isConnected = await testStockXConnection();
  console.log('StockX API connection status:', isConnected);
  return isConnected;
};

// Export the test function for easy access
export { testStockXConnection }; 