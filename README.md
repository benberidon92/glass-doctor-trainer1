# Glass Sales Roleplay Assistant

### How to Run Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Add your OpenAI API key:
   ```bash
   export OPENAI_API_KEY=your_api_key_here
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deploy to Netlify
- Ensure `public/` is the deploy folder.
- Server logic (`server.js`) must run on a server (Node/Heroku/Vercel).
- Netlify will serve the static frontend.
