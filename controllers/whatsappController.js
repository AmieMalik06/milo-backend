// controllers/whatsappController.js
const reminderService = require('../services/reminderService');
const twilioService = require('../services/twilioService');

exports.webhook = async (req, res) => {
  try {
    console.log('Webhook received:', req.body);
    
    if (!req.body) {
      console.error('No request body received');
      return res.status(400).send('No request body');
    }

    const { From, Body } = req.body;
    
    if (!From || !Body) {
      console.error('Missing From or Body in request:', req.body);
      return res.status(400).send('Missing From or Body');
    }
    
    const userPhone = From.replace('whatsapp:', '');
    const message = Body.trim();

    console.log(`Received message from ${userPhone}: ${message}`);

    const result = await reminderService.processMessage(userPhone, message);

    if (result.success) {
      await twilioService.sendMessage(userPhone, result.response);
    } else {
      await twilioService.sendMessage(userPhone, result.response);
    }

    res.status(200).send('OK');
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).send('Error processing message');
  }
};
