# 🤖 INTIME WhatsApp Business Scheduler - Demo Website

A Next.js 14+ demo website showcasing an AI-powered WhatsApp appointment scheduler for Georgian small businesses. Features **real Google Gemini AI** for natural Georgian language conversations.

![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-green)

---

## 🌟 Features

### 🎯 Real AI-Powered Chat
- **Google Gemini AI** integration for natural conversations
- Natural Georgian language understanding
- Context-aware responses
- Intelligent information extraction from conversational input

### 💬 WhatsApp-Style Interface
- Modern, responsive chat UI
- Typing indicators
- Message animations
- Chat history persistence

### 📅 Smart Booking System
- Service selection (haircut, massage, consultation)
- Date and time scheduling
- Automatic confirmation flow
- Google Calendar integration (planned)

### 🇬🇪 Georgian Language Support
- Full Georgian language interface
- Natural Georgian conversation patterns
- Bilingual support (Georgian/English)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Gemini API key

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd whatsapp-demo-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   
   Then update `.env.local`:
   ```bash
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   ```
   http://localhost:3000
   ```

---

## 📁 Project Structure

```
whatsapp-demo-website/
├── app/
│   ├── page.tsx              # Landing page
│   ├── demo/
│   │   └── page.tsx          # Interactive chat demo
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # AI chat API endpoint
│   ├── globals.css           # Global styles
│   └── layout.tsx            # Root layout
├── lib/
│   └── gemini.ts             # Gemini AI service
├── .env.local                # Environment variables (add your API key here)
├── package.json
└── README.md
```

---

## 🎭 Pages

### 1. Landing Page (`/`)
Marketing website with:
- Hero section with main CTA
- Features showcase (6 key features)
- How it works (6-step timeline)
- Target businesses
- Pricing tiers (Basic, Pro, Enterprise)
- Benefits/stats section
- Footer

### 2. Demo Page (`/demo`)
Interactive chat interface with:
- **Left Panel (40%):**
  - Instructions
  - Sample prompts (clickable)
  - Business information
  - Available services
  - AI assistant info

- **Right Panel (60%):**
  - WhatsApp-style chat UI
  - Real-time AI responses
  - Typing indicators
  - Message history
  - Reset functionality

---

## 🧠 AI Integration

### How It Works

The AI is powered by Google Gemini and configured with a comprehensive system prompt that includes:

1. **Identity**: ნინო, INTIME SCHEDULER AI assistant
2. **Business Context**: Services, hours, location
3. **Personality**: Friendly, professional, genuine
4. **Conversation Flow**: 5-step booking process
5. **Georgian Language**: Natural conversation patterns

### Example Conversations

**Simple Greeting:**
```
User: "გამარჯობა"
AI: "გამარჯობა! 👋 კეთილი იყოს თქვენი მობრძანება..."
```

**Natural Language Booking:**
```
User: "ხვალ საღამოს თმის შეჭრა მინდა"
AI: Understands service, date, and time preference automatically
```

**Complex Query:**
```
User: "რამდენი ღირს მასაჟი და როდის გაქვთ დრო?"
AI: Provides pricing and available times naturally
```

See [GEMINI_INTEGRATION.md](./GEMINI_INTEGRATION.md) for detailed documentation.

---

## 🎨 Tech Stack

- **Framework**: Next.js 15.5.4 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **AI**: Google Gemini AI (gemini-pro)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom WhatsApp-style chat

---

## 📋 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start
```

---

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### API Endpoints

#### POST `/api/chat`

**Request:**
```json
{
  "message": "user message",
  "context": {
    "step": "service_selection",
    "selectedService": null,
    "selectedDate": null,
    "selectedTime": null
  }
}
```

**Response:**
```json
{
  "message": "AI response in Georgian",
  "context": {
    "step": "date_selection",
    "selectedService": "haircut",
    "selectedDate": null,
    "selectedTime": null
  }
}
```

---

## 🎯 Use Cases

Perfect for Georgian small businesses:
- 💇 სილამაზის სალონები (Beauty Salons)
- 🏥 კლინიკები (Clinics)
- 💪 ფიტნეს ტრენერები (Fitness Trainers)
- 💼 კონსულტანტები (Consultants)
- 🔧 სარემონტო სერვისები (Repair Services)

---

## 📱 Responsive Design

- **Mobile**: Stacked layout, touch-optimized
- **Tablet**: Responsive grid layouts
- **Desktop**: Split-screen demo, multi-column landing page

Breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

---

## 🐛 Troubleshooting

### "API key not valid"
- Verify your API key in `.env.local`
- Get a new key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### "Rate limit exceeded"
- Gemini free tier: 60 requests/minute
- Wait a minute or upgrade your plan

### AI responds in English
- The AI is prompted to respond in Georgian
- This only happens if the user writes in English

### Chat not loading
- Check browser console for errors
- Verify the development server is running
- Clear browser cache and localStorage

---

## 📚 Documentation

- [Gemini Integration Guide](./GEMINI_INTEGRATION.md) - Detailed AI integration documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Google Gemini API](https://ai.google.dev/docs)

---

## 🤝 Contributing

This is a demo project. Feel free to:
- Fork the repository
- Create feature branches
- Submit pull requests
- Report issues

---

## 📄 License

This project is for demonstration purposes.

---

## 🙏 Acknowledgments

- **Google Gemini AI** for natural language processing
- **Next.js** for the amazing framework
- **Tailwind CSS** for beautiful styling
- **Framer Motion** for smooth animations

---

## 📞 Contact

For questions or support regarding INTIME Scheduler:
- Email: info@intime.ge
- Phone: +995 555 123 456
- Location: თბილისი, საქართველო

---

## ✨ Demo

Visit the live demo at `http://localhost:3000/demo` after running the development server.

Try these prompts:
- "გამარჯობა"
- "ხვალ თმის შეჭრა მინდა"
- "რამდენი ღირს მასაჟი?"
- "25 დეკემბერს 14:00-ზე კონსულტაცია"

---

**Built with ❤️ for Georgian small businesses**
# chatbot-demo
# chatbot-demo
# chatbot-demo
# chatbot-demo
# chatbot-demo
# chatbot-demo
# chatbot-demo
# chatbot-demo
# chatbot-demo
# chatbot-demo
