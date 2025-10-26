# WhatsApp Reminder Bot

A conversational WhatsApp chatbot that can set and send reminders using Twilio, MongoDB, and Gemini AI.

## Features

- 🤖 **Conversational AI**: Natural language processing using Gemini AI
- ⏰ **Smart Reminders**: Parse natural language to extract date/time
- 📱 **WhatsApp Integration**: Send and receive messages via Twilio
- 🗄️ **Database Storage**: MongoDB for persistent reminder storage
- ⚡ **Automated Scheduling**: Cron jobs for timely reminder delivery

## Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- Twilio account with WhatsApp Sandbox
- Google AI Studio account (for Gemini API)

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```env
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string

# Gemini AI Configuration
GEMINI_API_KEY=your_gemini_api_key

# Server Configuration
PORT=3000
```

3. Start the server:
```bash
npm start
```

### Twilio WhatsApp Setup

1. Go to [Twilio Console](https://console.twilio.com/)
2. Navigate to Messaging > Try it out > Send a WhatsApp message
3. Set up WhatsApp Sandbox
4. Configure webhook URL: `https://your-domain.com/webhook`
5. Use the sandbox number for testing

## Usage

### Setting Reminders

Users can send natural language messages like:

- "Remind me to call mom tomorrow at 2 PM"
- "Set an alarm for doctor appointment next Friday at 9 AM"
- "Remind me about the meeting in 2 hours"
- "Set a reminder for gym at 6 PM today"

### Conversational Chat

The bot can also handle general conversations:
- Greetings: "Hello", "Hi", "Good morning"
- Questions: "What can you do?", "How are you?"
- General chat

## API Endpoints

- `POST /webhook` - Twilio webhook for incoming WhatsApp messages
- `GET /health` - Health check endpoint

## Project Structure

```
├── models/
│   └── Reminder.js          # MongoDB schema for reminders
├── services/
│   ├── geminiService.js     # Gemini AI integration
│   ├── reminderService.js   # Reminder business logic
│   └── twilioService.js     # Twilio WhatsApp integration
├── server.js                # Main server file
├── package.json
└── README.md
```

## How It Works

1. **Message Reception**: Twilio sends incoming WhatsApp messages to `/webhook`
2. **AI Processing**: Gemini AI analyzes the message to determine if it's a reminder request
3. **Reminder Creation**: If it's a reminder, extract details and save to MongoDB
4. **Scheduled Delivery**: Cron job runs every minute to check for due reminders
5. **Message Sending**: Twilio sends reminder messages at scheduled times

## Error Handling

- Invalid date/time formats
- Past date validation
- API failures with fallback responses
- Database connection issues
- Twilio message delivery failures

## Development

To run in development mode:
```bash
npm run dev
```

## License

MIT License
