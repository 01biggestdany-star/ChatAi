# 🤖 AI Chat - Hosted on Replit

## How It Works
1. Server loads AI model ONCE when started
2. HTML is served from the same Replit server
3. Phone visits Replit URL
4. Everything runs on server - phone only sends/receives text
5. Zero model download on phone!

## Deployment
1. Upload these files to GitHub
2. Import to Replit
3. Click Run
4. Visit your Replit URL

## Files
- `server.js` - Main server with AI model
- `public/index.html` - Phone UI
- `package.json` - Dependencies
- `.replit` - Replit config

## Data Usage
- Model: 80MB (downloaded once on server)
- Phone: ~1KB per request