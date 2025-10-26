// cron/reminderCron.js
const cron = require('node-cron');
const reminderService = require('../services/reminderService');
const twilioService = require('../services/twilioService');

cron.schedule('* * * * *', async () => {
  try {
    console.log('Checking for pending reminders...');
    const pendingReminders = await reminderService.getPendingReminders();
    
    for (const reminder of pendingReminders) {
      console.log(`Sending reminder to ${reminder.userPhone}: ${reminder.message}`);
      
      const result = await twilioService.sendReminder(reminder.userPhone, reminder.message);
      
      if (result.success) {
        await reminderService.markReminderAsSent(reminder._id);
        console.log(`Reminder sent successfully: ${reminder._id}`);
      } else {
        await reminderService.markReminderAsFailed(reminder._id);
        console.error(`Failed to send reminder: ${reminder._id}`, result.error);
      }
    }
    
    if (pendingReminders.length > 0) {
      console.log(`Processed ${pendingReminders.length} reminders`);
    }
  } catch (error) {
    console.error('Error in cron job:', error);
  }
});
