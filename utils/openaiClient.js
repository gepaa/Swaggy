import OpenAI from 'openai';
import 'dotenv/config';

// Initialize OpenAI client with API key from environment variables
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Export the configured client
export default openai;

// Export a function to test the connection
export const testOpenAIConnection = async () => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: "Hello! This is a test message."
        }
      ],
      max_tokens: 50
    });
    
    console.log('OpenAI connection successful:', response.choices[0].message.content);
    return true;
  } catch (error) {
    console.error('OpenAI connection failed:', error.message);
    return false;
  }
}; 