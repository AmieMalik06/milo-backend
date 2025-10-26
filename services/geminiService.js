const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });
  }


  async parseReminderMessage(message) {
  try {
    const prompt = `
      Analyze this message and extract reminder information if it contains a request to set a reminder, alarm, or notification.
      
      Message: "${message}"
      
      If this is a reminder request, respond with a JSON object containing:
      {
        "isReminder": true,
        "title": "extracted reminder title/description",
        "datetime": "extracted date and time in ISO format (YYYY-MM-DDTHH:mm:ss)",
        "confidence": 0.8
      }
      
      If this is NOT a reminder request, respond with:
      {
        "isReminder": false,
        "response": "appropriate conversational response"
      }
      
      For date/time parsing, handle formats like:
      - "tomorrow at 2 PM"
      - "next Friday at 9 AM"
      - "December 25th at 3:30 PM"
      - "in 2 hours"
      - "at 2 AM tomorrow"
      
      Always use the current date as reference: ${new Date().toISOString()}
      
      Respond ONLY with valid JSON, no additional text.
    `;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log(' Gemini Raw Response:', text);
    
    const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const parsedResult = JSON.parse(cleanText);
    console.log(' Gemini Parsed Result:', JSON.stringify(parsedResult, null, 2));
    
    return parsedResult;
  } catch (error) {
    console.error('Error parsing reminder message:', error);
    return {
      isReminder: false,
      response: "I'm sorry, I had trouble understanding your message. Could you please try again?"
    };
  }
  }

  async generateConversationalResponse(message) {
    try {
      const prompt = `
        You are a friendly WhatsApp chatbot assistant. Respond to this message in a conversational, helpful manner.
        
        Message: "${message}"
        
        Keep responses:
        - Short and friendly (under 100 characters)
        - Conversational and natural
        - Helpful and encouraging
        
        If someone asks about setting reminders, guide them on how to do it.
        If it's a greeting, respond warmly.
        If it's a question, provide a helpful answer.
        
        Don't mention that you're an AI or bot.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Error generating conversational response:', error);
      return "I'm here to help! You can ask me to set reminders or just chat with me.";
    }
  }
}

module.exports = new GeminiService();
