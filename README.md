# DODA's Little Happy Place ♡

A small four-stage React experience made for DODA:
1. Welcome / mood check
2. Pop the bad mood clouds
3. Open three little gifts
4. A romantic lantern-lit night sky and final letter

## Run locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Edit the words

Open `src/App.jsx`.

- Change `DODA` in the welcome heading and final letter.
- Edit the `compliments` array for messages shown after popping clouds.
- Edit the `clouds` array for the ten cloud labels.
- Edit the gift card text in the `step === 3` section.
- Edit the `finalLetter` template string near the top of `src/App.jsx` to change the final message.
- The final message is typed one grapheme at a time (so heart emojis stay intact).
- Change the typing speed in `TypewriterLetter` (currently 15 milliseconds per character).
- The glowing DODA hearts are created by `DodaHeartBubbles`; their positions and sizes are editable there.

## Add personal photos

Create `public/images/` and put your images there, for example:
- `doda.jpg`
- `together1.jpg`
- `together2.jpg`

Then add an image in the relevant JSX section with a path like `/images/doda.jpg`.
The starter design does not require photos; it uses CSS illustrations and animations. The floating DODA heart badges and the larger final heart are also CSS-rendered.

## Add music (optional)

Create `public/audio/` and add a music file you have permission to use. You can then connect it to an HTML `<audio>` element in `src/App.jsx`. Browsers require a user gesture before audio can play.

## Deploy

Import this folder into Vercel or Netlify. Use:
- Build command: `npm run build`
- Output directory: `dist`

No backend or environment variables are required.
