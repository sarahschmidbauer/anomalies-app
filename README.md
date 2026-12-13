# NASA Anomaly Monitor

A mobile app built with React Native, Expo and TypeScript. It lets you browse NASA's
Astronomy Picture of the Day (APOD) for a date range and keep your own list of
"anomalies": entries with a name, a description and a photo.

The app was built as a course project in the module *Mobile Anwendungen*
at Hochschule München (April 2026).

## Features

- **Home:** start screen with an overview of the app
- **APOD search:** pick a start and end date, load the images from the NASA APOD API
  with `fetch`, with a loading state and error messages for HTTP and network errors
- **Detail view:** open an image with title, copyright and explanation, and save it
  to your own list
- **New anomaly:** create an entry with name, description and an image from the
  camera or the gallery
- **My anomalies:** list of all saved entries, with a confirmation dialog before deleting
- **On-device storage:** entries are kept with AsyncStorage, so they survive a restart

## Tech stack

- React Native 0.81, Expo SDK 54, Expo Router (tabs and dynamic routes)
- TypeScript
- React Context for shared state (`AnomalyContext`, `ApodContext`)
- Custom hook for the image picker (`useImagePicker`)
- AsyncStorage for local persistence
- NASA APOD API

## Project structure

```
app/            screens and navigation (Expo Router)
  (tabs)/       home, search, new, my anomalies
  apod/[id].tsx detail view for one APOD image
components/     reusable UI components
context/        global state with React Context
hooks/          custom hooks
services/       API access (apodService.ts)
constants/      shared colors
```

## Getting started

Requirements: Node.js and the Expo Go app on your phone (or an emulator).

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go.

### NASA API key (optional)

Without a key, the app uses NASA's public `DEMO_KEY`, which has a low request limit.
For your own key, register for free at [api.nasa.gov](https://api.nasa.gov), copy
`.env.example` to `.env.local` and add the key there:

```
EXPO_PUBLIC_NASA_API_KEY=your_key_here
```

`.env.local` is ignored by Git, so the key is never committed.

## Credits

- Images and texts: [NASA APOD](https://apod.nasa.gov)
- Home screen photo: cottonbro studio on [Pexels](https://www.pexels.com)
