# Commons

A small, real-time room chat app built with React and Firebase. Sign in with
Google, drop into one of five default rooms (or open your own), and chat —
messages sync instantly for everyone in the room.

![Tech](https://img.shields.io/badge/React-18-61DAFB) ![Tech](https://img.shields.io/badge/Firebase-10-FFCA28) ![License](https://img.shields.io/badge/license-MIT-lightgrey)

## Features

- **Google sign-in** — one click, no passwords to manage.
- **Default rooms** — General, Study Hall, Tech Talk, Random, and
  Announcements, shown as cards on the room picker screen.
- **Custom rooms** — type any room name to open (or create) it on the fly.
- **Live messaging** — powered by Firestore's real-time listeners, so
  messages appear for everyone without refreshing.
- **Responsive, accessible UI** — works down to phone-sized screens, visible
  keyboard focus states, and respects reduced-motion settings.

## Tech stack

| Layer      | Choice                          |
|------------|----------------------------------|
| UI         | React 18 (Create React App)      |
| Auth       | Firebase Authentication (Google) |
| Database   | Cloud Firestore                  |
| Session    | `universal-cookie` (stores the auth token) |
| Hosting    | Vercel (or Firebase Hosting)     |

## Project structure

```
src/
  components/
    Auth.js         # Sign-in screen
    RoomPicker.js    # Room cards + custom room form
    Chat.js          # Message list + composer
  rooms.js           # Default room definitions (edit here to add rooms)
  firebase-config.js  # Reads Firebase keys from environment variables
  App.js
  App.css
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later and npm
- A free [Firebase](https://console.firebase.google.com/) account
- [VS Code](https://code.visualstudio.com/) with the built-in terminal

## 1. Set up Firebase

1. Go to the [Firebase console](https://console.firebase.google.com/) and
   create a new project.
2. In **Build > Authentication**, click **Get started**, then enable the
   **Google** sign-in provider.
3. In **Build > Firestore Database**, click **Create database** and start in
   production mode (any region is fine).
4. Once created, open the **Rules** tab and paste the contents of
   [`firestore.rules`](./firestore.rules) from this repo, then **Publish**.
5. Go to **Project settings > General**, scroll to **Your apps**, and click
   the **</>** (web) icon to register a new web app. Copy the config values
   shown — you'll need them in the next step.

## 2. Configure the project locally

1. Open the project folder in VS Code (`File > Open Folder…`).
2. Open the built-in terminal: `` Terminal > New Terminal `` (or `` Ctrl+` ``).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy the environment template and fill in your Firebase values:
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` in VS Code and paste in the values from the Firebase
   config you copied earlier.
5. Start the dev server:
   ```bash
   npm start
   ```
   The app opens at `http://localhost:3000`. Sign in with Google and you
   should see the room picker.

## 3. Deploy it (step by step, from VS Code)

These steps deploy to **Vercel**, which is free for personal projects and
integrates cleanly with GitHub.

### A. Push the project to GitHub

1. In VS Code's terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Create a new empty repository on [GitHub](https://github.com/new) (don't
   add a README there — you already have one).
3. Copy the remote URL GitHub gives you, then run:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git branch -M main
   git push -u origin main
   ```
   Tip: VS Code's **Source Control** tab (left sidebar, branch icon) can do
   all of this through the UI too, if you'd rather click than type.

### B. Connect Vercel

1. Install the **Vercel** extension in VS Code from the Extensions tab
   (optional but convenient), or just use the Vercel website — either works.
2. Go to [vercel.com](https://vercel.com) and sign in with your GitHub
   account.
3. Click **Add New… > Project**, then select the repository you just
   pushed.
4. Vercel auto-detects Create React App. Leave the build settings as-is:
   - **Build command:** `npm run build`
   - **Output directory:** `build`

### C. Add environment variables (the step that trips people up)

Your `.env.local` file is git-ignored on purpose, so Vercel doesn't get your
Firebase keys automatically — you need to add them yourself:

1. Still on the "Configure Project" screen (or later under **Settings >
   Environment Variables** if you've already deployed once), add each
   variable from your `.env.local` file one at a time:
   - `REACT_APP_FIREBASE_API_KEY`
   - `REACT_APP_FIREBASE_AUTH_DOMAIN`
   - `REACT_APP_FIREBASE_PROJECT_ID`
   - `REACT_APP_FIREBASE_STORAGE_BUCKET`
   - `REACT_APP_FIREBASE_MESSAGING_SENDER_ID`
   - `REACT_APP_FIREBASE_APP_ID`
   - `REACT_APP_FIREBASE_MEASUREMENT_ID`
2. Click **Deploy**.

### D. Authorize the deployed domain in Firebase

Google sign-in will fail on the live site until Firebase trusts the domain:

1. Once deployed, copy your live URL (e.g. `your-app.vercel.app`).
2. In the Firebase console, go to **Authentication > Settings > Authorized
   domains** and click **Add domain**. Paste in your Vercel domain.

### E. Verify

Open your live URL, sign in with Google, and send a message in one of the
default rooms. Open the same URL in a second browser (or incognito window)
and confirm messages show up on both instantly.

Any time you push new commits to `main`, Vercel automatically rebuilds and
redeploys — no extra steps needed.

## Troubleshooting

- **Blank page after deploy / "Firebase: Error (auth/invalid-api-key)"** —
  one of the environment variables in Vercel is missing or misspelled;
  double-check them against `.env.local`.
- **Google sign-in popup closes immediately** — the deployed domain isn't in
  Firebase's authorized domains list yet (see step D above).
- **Messages don't appear for other users** — check the Firestore rules
  were published, and that both users are signed in (rules require
  `request.auth != null`).

## Adding or editing rooms

Default rooms live in a single place: [`src/rooms.js`](./src/rooms.js). Add
an object with an `id`, `name`, `description`, `icon` (any emoji), and
`color` (any hex value) to add a new room card — no other file needs to
change.

## License

MIT — use this however is useful to you.
