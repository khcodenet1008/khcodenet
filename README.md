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
2. Deploy using the committed `netlify.toml`.
3. Confirm form detection is enabled in the Netlify dashboard so the contact form appears as `contact`.

Netlify runs `npm run build` and publishes `dist`.
