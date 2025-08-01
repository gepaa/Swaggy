import openai, { testOpenAIConnection } from './openaiClient.js';

// Example function to generate a response using OpenAI
export const generateResponse = async (userMessage) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: userMessage
        }
      ],
      max_tokens: 150
    });
    
    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating response:', error);
    throw error;
  }
};

// Example function to analyze text
export const analyzeText = async (text) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that analyzes text and provides insights."
        },
        {
          role: "user",
          content: `Please analyze this text: ${text}`
        }
      ],
      max_tokens: 200
    });
    
    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error analyzing text:', error);
    throw error;
  }
};

// Export the test function for easy access
export { testOpenAIConnection }; 