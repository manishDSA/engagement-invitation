# Royal Engagement Invitation

A responsive React + JavaScript digital invitation with a royal maroon-and-gold theme.

## Features
- Envelope-inspired welcome screen and click-to-open transition
- Floating rose petals
- Countdown timer
- Event date, time, venue, and Google Maps directions
- Engagement photo gallery using local images
- Supplied photo as the opening-screen background and middle gallery photo
- Background music control
- Responsive layouts and reduced-motion support

## Run locally

```bash
npm install
npm run dev
```

Visit the URL shown by Vite (usually http://localhost:5173).

## Share online

The `main` branch deploys to Vercel at https://engagement-invitation-rho-seven.vercel.app/ and GitHub Pages at https://manishdsa.github.io/engagement-invitation/. GitHub pushes trigger deployments after the respective workflows complete. In the repository settings, ensure **Pages → Build and deployment → Source** is set to **GitHub Actions**.

## Personalize

Open `src/App.jsx` and edit the `EVENT` object near the top:
- `groom`
- `bride`
- `date` (local date/time: `YYYY-MM-DDTHH:mm:ss`)
- `displayDate`
- `time`
- `venue`
- `address`
- `message`

The gallery uses `public/images/engagement-1.jpg`, `public/images/background_image.jpeg`, and `public/images/engagement-3.jpg`. The supplied background photo also appears behind the opening invitation screen.

## Background music

The supplied track in `public/music.mp3` starts when visitors open the invitation. They can pause or resume it with the Music toggle. Replace it only with audio you own or have permission to publish.

## Build

```bash
npm run build
```
