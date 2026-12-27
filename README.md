# Event Explorer

Event Explorer is a responsive local event discovery platform built with React and Vite. It helps users browse events, filter experiences, view event details, reserve a demo seat, create an account, manage their profile, and recover passwords through Firebase Authentication.

## Purpose

This project is an academic single-page application demonstrating modern React routing, Firebase Authentication, protected routes, dynamic titles, responsive UI, and polished event discovery flows.

## Live and Repository

- Live website: `Live deployment URL placeholder`
- GitHub repository: `GitHub repository URL placeholder`

## Main Features

- Swiper-powered hero slider
- Six or more realistic events across technology, music, sports, art, business, and education
- Event search, category filtering, date sorting, and clear-filter states
- Firebase email/password and Google authentication
- Protected event details, profile, and bookings routes
- Destination-preserving login redirects
- Email/password registration with profile information
- Forgot-password flow with Gmail redirect
- Editable Firebase display name and photo URL
- Demo-only seat reservation form
- Responsive navigation and mobile menu
- Dynamic document titles and toast notifications
- Custom 404 page

## Technology

- React
- Vite
- JavaScript ES6+
- Tailwind CSS
- DaisyUI
- React Router DOM
- Firebase Authentication
- Swiper.js
- React Hot Toast
- React Helmet Async
- Lucide React

## Installation

```bash
npm install
```

## Environment Configuration

1. Copy `.env.example` to `.env`.
2. Add your own Firebase web configuration values to the Vite environment variables.
3. Never commit `.env` or real credentials.

```text
VITE_apiKey=
VITE_authDomain=
VITE_projectId=
VITE_storageBucket=
VITE_messagingSenderId=
VITE_appId=
```

The app reads these values from `src/firebase/firebase.config.js`.

## Firebase Setup

In the Firebase console:

1. Create or select a Firebase web app.
2. Enable Authentication.
3. Enable the Email/Password provider.
4. Enable the Google provider.
5. Add your local and deployed domains to Authorized Domains.

The project uses the modular Firebase SDK and does not implement email verification or store passwords/tokens in localStorage.

## Local Development

```bash
npm run dev
```

Open the local URL printed by Vite.

## Validation

```bash
npm run lint
npm run build
npm run preview
```

## Netlify Deployment

1. Push the project to GitHub.
2. Create a Netlify site from the repository.
3. Set the build command to `npm run build`.
4. Set the publish directory to `dist`.
5. Add the Firebase Vite environment variables in Netlify site settings.
6. The included `public/_redirects` file supports direct SPA route refreshes.

## Firebase Hosting Deployment

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy --only hosting
```

Choose `dist` as the public directory and configure the app as a single-page app. The included `firebase.json` contains the SPA rewrite.
