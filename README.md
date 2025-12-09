# 🎉 BirthdayPlannerBot

A modern, AI-powered birthday party planning website with integrated Google Gemini AI for generating creative party ideas.

## ✨ Features

- **AI Prompt Generator**: Get personalized birthday party ideas using Google Gemini AI
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient designs with smooth animations
- **Interactive Widget**: Floating AI bot button for easy access

## 🚀 Getting Started

### Prerequisites

- A web browser (Chrome, Firefox, Safari, Edge)
- Google Gemini API Key (already configured)

### Installation

1. Open `index.html` in your web browser
2. Click the purple AI bot button in the bottom-right corner
3. Enter your party description and click "Generate Ideas"

## 🔑 API Configuration

The Google Gemini API key is stored in `assets/js/config.js`. 

**Important Security Notes:**
- Never commit `config.js` to public repositories
- The `.gitignore` file is configured to exclude it
- For production, use environment variables or server-side API calls

## 📁 Project Structure

```
birthdayplannerbot/
├── assets/
│   ├── css/
│   │   └── styles.css          # All styling including AI bot widget
│   └── js/
│       ├── config.js            # API configuration (DO NOT COMMIT)
│       └── main.js              # Main JavaScript with AI integration
├── index.html                   # Homepage with AI bot widget
├── planning.html
├── services.html
├── pricing.html
├── testimonials.html
├── faq.html
├── contact.html
├── payment.html
├── .gitignore                   # Protects sensitive files
└── README.md                    # This file
```

## 🤖 AI Bot Usage

1. **Open the Bot**: Click the floating purple button in the bottom-right
2. **Describe Your Party**: Enter details like:
   - "A superhero themed party for a 7-year-old boy"
   - "Elegant 50th birthday celebration for adults"
   - "Princess party for a 5-year-old girl"
3. **Generate Ideas**: Click "Generate Ideas" button
4. **Get AI Suggestions**: Receive personalized recommendations for:
   - Party themes
   - Decorations
   - Activities & games
   - Food & treats
   - Entertainment options
   - Pro tips

## 🛠️ Customization

### Changing API Settings

Edit `assets/js/config.js`:
```javascript
const API_CONFIG = {
  GEMINI_API_KEY: 'your-api-key-here',
  GEMINI_API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent'
};
```

### Styling the AI Bot

Edit `assets/css/styles.css` - look for the `/* AI Bot Widget */` section.

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🔒 Security Best Practices

1. **Never expose API keys in client-side code for production**
2. For production apps, implement a backend proxy:
   - Create a server endpoint that calls the Gemini API
   - Store API key in environment variables
   - Frontend calls your backend, not Google directly

3. **Rate Limiting**: Consider implementing rate limits to prevent API abuse

## 📝 License

This project is for educational and personal use.

## 🤝 Support

For issues or questions, contact the development team.

---

**Made with ❤️ for unforgettable birthday celebrations!**
