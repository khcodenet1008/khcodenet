# khcode

Portfolio website for the khcode software development team.

## Run Locally

**Prerequisites:** Node.js 20 or newer.

1. Install dependencies:
   `npm ci`
2. Run the development server:
   `npm run dev`

## Deploy to Netlify

1. Import the repository into Netlify.
2. Create a Telegram bot with BotFather and add it to the chat that should receive inquiries.
3. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in the Netlify environment variables.
4. Deploy using the committed `netlify.toml`.

Netlify runs `npm run build`, publishes `dist`, and routes contact requests through the
`send-contact` function so the Telegram bot token is never included in the browser bundle.
