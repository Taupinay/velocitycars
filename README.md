# Rent-a-Car Booking Website

A static website for hiring cars, built to publish on GitHub Pages.

## Features

- Responsive multi-page site: `Home`, `Fleet`, `Book`, `About`
- Available car fleet and booking form
- Booking confirmation modal
- Simple client-side interaction with JavaScript

## Publish to GitHub Pages

1. Create a new repository on GitHub named `rentacar` (or use an existing repo).
2. Push this project to the repository.
3. In repository settings, enable GitHub Pages from the `main` branch and root folder.
4. Open the generated site URL shown by GitHub Pages.

## Local preview

Open `index.html` in your browser or use a static server tool such as:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## WhatsApp booking automation

This project now includes a backend endpoint that can deliver booking confirmations to WhatsApp automatically.

1. Copy `.env.example` to `.env`.
2. Set `WHATSAPP_API_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, and `WHATSAPP_RECIPIENT_NUMBER`.
3. Install dependencies:

```powershell
npm install
```

4. Start the backend:

```powershell
npm start
```

5. Open `http://localhost:3000/book.html` and submit the booking form.

If the backend is not configured or the WhatsApp API call fails, the form falls back to opening WhatsApp with the booking text prefilled.
