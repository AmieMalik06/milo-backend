const twilio = require('twilio');

class TwilioService {
  constructor() {
    this.client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
    this.whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER;
  }

  async sendMessage(to, message) {
    try {
      const result = await this.client.messages.create({
        body: message,
        from: this.whatsappNumber,
        to: `whatsapp:${to}`
      });
      
      console.log(`Message sent successfully: ${result.sid}`);
      return { success: true, messageId: result.sid };
    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      return { success: false, error: error.message };
    }
  }

  async sendReminder(phoneNumber, reminderMessage) {
    try {
      const message = `Reminder: ${reminderMessage}`;
      return await this.sendMessage(phoneNumber, message);
    } catch (error) {
      console.error('Error sending reminder:', error);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new TwilioService();
