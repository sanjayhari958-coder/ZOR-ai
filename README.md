# ZOR AI - updated project

## Project layout
- `server.js` - Express backend and OpenAI Responses API endpoint
- `public/index.html` - Chat interface
- `public/style.css` - Responsive dark UI
- `public/script.js` - Chat, conversation history, and API connection

## Run locally
1. Install Node.js.
2. In this folder, run `npm install`.
3. Set `OPENAI_API_KEY` in your local environment or create `.env` from `.env.example` and add your key.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Deploy on Render
1. Upload these files to your GitHub repository, keeping the `public` folder structure.
2. In Render, use **Web Service**.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. In Render > Environment, add `OPENAI_API_KEY` with your own API key. Never put the key in frontend files or GitHub.
6. Optional: set `OPENAI_MODEL` to a model your API account can use.
7. Deploy or manually redeploy the service.

The homepage is now served from `public/index.html`. The API endpoint is `/api/chat`.
