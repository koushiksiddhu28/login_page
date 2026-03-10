# PopX User Login (React + Vite)

A small React + Vite UI that recreates the PopX screens (Welcome, Login, Create Account, Account Settings) with **CSS** and **React Router**.  
User details entered in forms are stored using **React Context (`useContext`)** and displayed dynamically on the Account Settings page.

## Tech

- React (JS)
- Vite
- CSS
- React Router DOM
- React Context (`useContext`)

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173/`).

## Pages / Routes

- `/` → Welcome
- `/login` → Login
- `/create-account` → Create Account
- `/account-settings` → Account Settings (shows dynamic user data)

## Dynamic data (useContext)

User details are stored in a context provider:

- File: `src/context/UserContext.jsx`
- Provider: `UserProvider`
- Hook: `useUser()`

### Defaults / placeholders

If the user leaves fields empty, these defaults are used:

- **Name**: `koushik`
- **Email**: `koushik@gmail.com`
- **Company**: `educase`

Placeholders also use the same values where relevant.

## Build

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

