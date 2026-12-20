# TimeBack AI

A starter project for a public website that lets visitors upload an old photo and request AI colorization or animation.

## Run it locally

1. Install Node.js (LTS).
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Current status

- Responsive public-facing landing page: ready.
- Image selection, preview, drag-and-drop, file type and size checks: ready.
- Server upload endpoint: ready.
- AI colorization and animation: **not connected yet**. The endpoint intentionally returns a clear message until an AI provider is selected and integrated.

## Before publishing

- Choose AI services for colorization and animation, then add their API calls in `server.js`.
- Store secret API keys as hosting-provider environment variables. Never put keys in `public/app.js`.
- Add rate limits, abuse protection, upload deletion/retention rules, privacy notice, and clear consent before accepting public uploads.
- Use an adult's help for hosting accounts, provider terms, and any paid API setup. Do not publish personal API keys.
- Test uploads and deletion behavior before sharing the public link.

This starter keeps uploaded images in server memory and does not save them to disk. The AI integration must preserve that privacy-conscious approach or clearly explain any provider retention.
