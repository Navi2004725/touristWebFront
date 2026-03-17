# Tourist Web Frontend

Industry-grade frontend for a tourism and hospitality booking platform. This app delivers customer-facing booking flows and an admin console for managing hotels, rooms, and bookings.

## Highlights

- Customer booking experience with protected routes
- Admin dashboard for hotels, rooms, and bookings management
- Google OAuth login and Google Maps location picker
- Modular pages for client and admin workflows
- Built with React 19, Vite 7, Tailwind CSS 4

## Tech Stack

- React + Vite
- React Router
- Tailwind CSS
- Axios
- React Hot Toast
- Google OAuth (`@react-oauth/google`)
- Google Maps (`@react-google-maps/api`)

## Project Structure

- `pages/`
- `pages/admin/` admin console views
- `pages/client/` customer booking and services
- `pages/component/` shared UI widgets
- `src/` app entry and global styles
- `public/` static assets

## Key User Flows

- Login and registration with email/password
- Google OAuth sign-in
- Browse services and accommodations
- Create room bookings
- View booking confirmations
- Contact us with embedded map
- Admin: create/update hotels and rooms, view bookings

## Local Development

1. Install dependencies

```bash
npm install
```

2. Start the dev server

```bash
npm run dev
```

3. Open the app

The app runs on the Vite default host and port.

## Available Scripts

- `npm run dev` start local development server
- `npm run build` build production assets
- `npm run preview` preview production build
- `npm run lint` run ESLint

## Backend Integration

The UI currently calls a backend API at `http://localhost:8080` for:

- Authentication (`/auth/login`, `/auth/signUp`)
- User profile (`/user`)
- Hotels and rooms management (`/hotels`, `/rooms`)
- Bookings (`/booking`)

If your backend runs on a different host or port, update the endpoints accordingly.

## Google Services

The frontend uses Google OAuth and the Google Maps JavaScript API.

- OAuth: configure the Google OAuth client in the provider setup
- Maps: update the API key used in `pages/component/locationSetter.jsx`

For production, move secrets and endpoints into environment variables (for example, `VITE_API_BASE_URL` and `VITE_GOOGLE_MAPS_API_KEY`) and load them through Vite.

## Security Notes

- Auth tokens are stored in `localStorage` for session continuity.
- Admin access is verified via the `/user` endpoint and role checks.

## Deployment

1. Build the app

```bash
npm run build
```

2. Deploy `dist/` to your hosting provider.

## License

Private project. All rights reserved.
