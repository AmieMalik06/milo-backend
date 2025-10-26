require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db'); 

const whatsappRoutes = require('./routes/whatsappRoutes');
require('./cron/reminderCron');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

connectDB();

app.use('/', whatsappRoutes);

app.listen(port, () => {
  console.log(` WhatsApp Reminder Bot server running on port ${port}`);
  console.log(` Webhook URL: http://localhost:${port}/webhook`);
});

module.exports = app;
