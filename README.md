# Royal Engagement Invitation

A responsive React + JavaScript digital invitation with a royal maroon-and-gold theme.

## Features
- Envelope-inspired welcome screen and click-to-open transition
- Floating rose petals
- Countdown timer
- Event date, time, venue, and Google Maps directions
- Sample photo gallery with local images
- RSVP email submission through FormSubmit
- Background music control
- Responsive layouts and reduced-motion support

## Run locally

```bash
npm install
npm run dev
```

Visit the URL shown by Vite (usually http://localhost:5173).

## Share online

The `main` branch deploys to GitHub Pages at https://manishdsa.github.io/engagement-invitation/ after the Pages workflow completes. In the repository settings, ensure **Pages → Build and deployment → Source** is set to **GitHub Actions**.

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

Replace the sample photos in `public/images/` with your couple photos, keeping the filenames referenced by `src/App.jsx`.

## Background music

Place your chosen audio file at `public/music.mp3`. Use music you own or have permission to use. Music starts only when the visitor taps the Music toggle (browsers generally block autoplay).

## RSVP email

RSVP responses are submitted to `solankimanish76330@gmail.com` through FormSubmit. The first submission requires confirming FormSubmit's activation email in that inbox before responses can be delivered. The endpoint is public in this front-end app, so do not collect sensitive information in the RSVP form.

## Build

```bash
npm run build
```
