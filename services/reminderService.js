const Reminder = require('../models/Reminder');
const geminiService = require('./geminiService');

class ReminderService {
  async processMessage(userPhone, message) {
    try {
      const parsedResult = await geminiService.parseReminderMessage(message);
      
      if (parsedResult.isReminder) {
        return await this.createReminder(userPhone, parsedResult);
      } else {
        const response = await geminiService.generateConversationalResponse(message);
        return {
          success: true,
          response: response,
          isReminder: false
        };
      }
    } catch (error) {
      console.error('Error processing message:', error);
      return {
        success: false,
        response: "I'm sorry, something went wrong. Please try again.",
        isReminder: false
      };
    }
  }

  async createReminder(userPhone, reminderData) {
    try {
      const scheduledTime = new Date(reminderData.datetime);
      const now = new Date();
      
      if (scheduledTime <= now) {
        return {
          success: false,
          response: "I can't set reminders for past times. Please provide a future date and time.",
          isReminder: false
        };
      }

      const reminder = new Reminder({
        userPhone: userPhone,
        message: reminderData.title,
        scheduledTime: scheduledTime,
        status: 'pending'
      });

      await reminder.save();

      const formattedTime = scheduledTime.toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });

      return {
        success: true,
        response: ` Reminder set! I'll remind you about "${reminderData.title}" on ${formattedTime}.`,
        isReminder: true,
        reminderId: reminder._id
      };
    } catch (error) {
      console.error('Error creating reminder:', error);
      return {
        success: false,
        response: "I'm sorry, I couldn't create that reminder. Please check the date and time format.",
        isReminder: false
      };
    }
  }

  async getPendingReminders() {
    try {
      return await Reminder.find({
        status: 'pending',
        scheduledTime: { $lte: new Date() }
      });
    } catch (error) {
      console.error('Error fetching pending reminders:', error);
      return [];
    }
  }

  async markReminderAsSent(reminderId) {
    try {
      await Reminder.findByIdAndUpdate(reminderId, {
        status: 'sent',
        sentAt: new Date()
      });
    } catch (error) {
      console.error('Error marking reminder as sent:', error);
    }
  }

  async markReminderAsFailed(reminderId) {
    try {
      await Reminder.findByIdAndUpdate(reminderId, {
        status: 'failed'
      });
    } catch (error) {
      console.error('Error marking reminder as failed:', error);
    }
  }
}

module.exports = new ReminderService();
