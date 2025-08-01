# StockX API Setup Guide

This guide explains how to set up and use the StockX API via RapidAPI for product information and pricing in your Swaggy project.

## Setup Steps

### 1. Environment Variables
The following variables have been added to your `.env` file:
```
STOCKX_API_KEY=ad8f56f0bemsh5b2c2c9ae154b70p12bdbcjsn8caeea6f2bef
STOCKX_API_HOST=stockx-api.p.rapidapi.com
```

### 2. Dependencies
- `axios`: HTTP client for making API requests (already installed)

### 3. Files Created
- `utils/stockxClient.js`: Main StockX API client with configured axios instance
- `utils/stockxExample.js`: Example usage functions

## API Functions

### `searchProducts(query, options)`
Search for products on StockX.

**Parameters:**
- `query` (string): Search query
- `options` (object, optional): Additional search options

**Returns:** Promise<Object> - Search results

### `getProductDetails(productId)`
Get detailed information about a specific product.

**Parameters:**
- `productId` (string): StockX product ID

**Returns:** Promise<Object> - Product details

### `getProductPricing(productId)`
Get pricing information for a product.

**Parameters:**
- `productId` (string): StockX product ID

**Returns:** Promise<Object> - Pricing data

### `getTrendingProducts(options)`
Get currently trending products.

**Parameters:**
- `options` (object, optional): Additional options

**Returns:** Promise<Object> - Trending products

### `searchSneakers(query, options)`
Search specifically for sneakers.

**Parameters:**
- `query` (string): Search query
- `options` (object, optional): Additional options

**Returns:** Promise<Object> - Sneaker search results

### `getBrandInfo(brandName)`
Get information about a specific brand.

**Parameters:**
- `brandName` (string): Brand name

**Returns:** Promise<Object> - Brand information

### `testStockXConnection()`
Test the StockX API connection.

**Returns:** Promise<boolean> - True if connection is successful

## Usage Examples

### Basic Product Search
```javascript
import { searchProducts } from './utils/stockxClient.js';

const results = await searchProducts('Nike Air Jordan 1', {
  limit: 10,
  page: 1
});
console.log('Search results:', results);
```

### Get Product Details and Pricing
```javascript
import { getProductDetails, getProductPricing } from './utils/stockxClient.js';

const productId = 'your-product-id';
const [details, pricing] = await Promise.all([
  getProductDetails(productId),
  getProductPricing(productId)
]);

console.log('Product details:', details);
console.log('Pricing:', pricing);
```

### Get Trending Products
```javascript
import { getTrendingProducts } from './utils/stockxClient.js';

const trending = await getTrendingProducts({
  limit: 20,
  category: 'sneakers'
});
console.log('Trending products:', trending);
```

### Search for Sneakers
```javascript
import { searchSneakers } from './utils/stockxClient.js';

const sneakers = await searchSneakers('Air Force 1', {
  limit: 15,
  sort: 'relevance'
});
console.log('Sneaker results:', sneakers);
```

### Get Brand Information
```javascript
import { getBrandInfo } from './utils/stockxClient.js';

const nikeInfo = await getBrandInfo('Nike');
console.log('Nike brand info:', nikeInfo);
```

## Fashion-Specific Features

### Search Popular Sneaker Models
```javascript
import { exampleSearchPopularSneakers } from './utils/stockxExample.js';

const popularSneakers = await exampleSearchPopularSneakers();
console.log('Popular sneaker models:', popularSneakers);
```

### Get Product with Pricing Analysis
```javascript
import { exampleGetProductWithPricing } from './utils/stockxExample.js';

const productAnalysis = await exampleGetProductWithPricing('product-id');
console.log('Pricing analysis:', productAnalysis.analysis);
```

### Search for Clothing Items
```javascript
import { exampleSearchClothing } from './utils/stockxExample.js';

const clothing = await exampleSearchClothing('Supreme hoodie');
console.log('Clothing results:', clothing);
```

## API Configuration

The StockX client is configured with:
- **Base URL**: `https://stockx-api.p.rapidapi.com`
- **Headers**: RapidAPI authentication headers
- **Timeout**: 10 seconds
- **Content-Type**: application/json

## Error Handling

```javascript
try {
  const results = await searchProducts('Nike');
  console.log('Success:', results);
} catch (error) {
  console.error('StockX API Error:', error.message);
  
  if (error.response) {
    console.log('Status:', error.response.status);
    console.log('Data:', error.response.data);
  }
}
```

## Rate Limits

RapidAPI StockX API has rate limits:
- **Free tier**: Limited requests per month
- **Paid tiers**: Higher limits based on subscription
- **Per-minute limits**: Varies by endpoint

## Authentication

The API uses RapidAPI authentication:
- **X-RapidAPI-Key**: Your API key
- **X-RapidAPI-Host**: API host domain
- **Content-Type**: application/json

## Security Notes

- API keys are loaded from environment variables
- The `.env` file is in `.gitignore` to prevent exposure
- Never share your API key publicly
- Monitor your API usage to avoid exceeding limits

## Testing

To test the integration:
```javascript
import { testStockXConnection } from './utils/stockxClient.js';

const isWorking = await testStockXConnection();
if (isWorking) {
  console.log('StockX API is ready to use!');
} else {
  console.log('Check your API key and internet connection');
}
```

## Common Use Cases

### 1. Product Discovery
```javascript
// Search for trending sneakers
const trending = await getTrendingProducts({ category: 'sneakers' });

// Search for specific brands
const nikeProducts = await searchProducts('Nike', { limit: 20 });
```

### 2. Price Analysis
```javascript
// Get product pricing
const pricing = await getProductPricing(productId);

// Compare current vs retail price
const priceDiff = pricing.currentPrice - pricing.retailPrice;
const markup = (priceDiff / pricing.retailPrice) * 100;
```

### 3. Brand Research
```javascript
// Get brand information
const brandInfo = await getBrandInfo('Supreme');

// Search brand products
const brandProducts = await searchProducts('Supreme', { limit: 50 });
```

## Best Practices

1. **Caching**: Cache API responses to reduce requests
2. **Error Handling**: Always wrap API calls in try-catch blocks
3. **Rate Limiting**: Implement request throttling
4. **Data Validation**: Validate API responses before use
5. **Monitoring**: Track API usage and costs

## Integration with Other APIs

The StockX API can be combined with:
- **Google Cloud Vision**: Analyze product images
- **Remove.bg**: Remove backgrounds from product photos
- **OpenAI**: Generate product descriptions or recommendations 