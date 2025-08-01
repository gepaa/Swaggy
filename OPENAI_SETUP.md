# OpenAI API Setup Guide

This guide explains how to set up and use the OpenAI API in your Swaggy project.

## Setup Steps

### 1. Environment Variables
Create a `.env` file in the root directory of your project with the following content:

```
OPENAI_API_KEY=your_openai_api_key_here
```

### 2. Dependencies Installed
The following packages have been installed:
- `openai`: Official OpenAI SDK for Node.js
- `dotenv`: For loading environment variables

### 3. Files Created
- `utils/openaiClient.js`: Main OpenAI client configuration
- `utils/openaiExample.js`: Example usage functions

## Usage

### Basic Usage
```javascript
import openai from './utils/openaiClient.js';

// Use the client directly
const response = await openai.chat.completions.create({
  model: "gpt-3.5-turbo",
  messages: [
    {
      role: "user",
      content: "Your message here"
    }
  ]
});
```

### Using Example Functions
```javascript
import { generateResponse, analyzeText, testOpenAIConnection } from './utils/openaiExample.js';

// Test the connection
await testOpenAIConnection();

// Generate a response
const response = await generateResponse("Hello, how are you?");

// Analyze text
const analysis = await analyzeText("Some text to analyze");
```

## Security Notes
- The `.env` file is already in `.gitignore` to prevent API keys from being committed
- Never share your API key publicly
- Consider using different API keys for development and production

## Testing
To test if everything is working, you can run:
```javascript
import { testOpenAIConnection } from './utils/openaiExample.js';
await testOpenAIConnection();
```

This will send a test message to OpenAI and log the result to the console. 