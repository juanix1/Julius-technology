# Asili Restaurant — Digital Menu

A premium, responsive restaurant menu concept celebrating Kenyan classics and Swahili coastal cuisine. Built with plain HTML, CSS and JavaScript.

## Features
- Cinematic dark-and-gold visual direction with rotating featured dishes
- Responsive layout for mobile, tablet and desktop
- Menu categories and live search
- Basket with quantity controls and subtotal calculation
- WhatsApp order-message preparation (requires the restaurant's real number)
- Basic SEO and social-sharing metadata

## Run locally
No build step or dependencies are required. Open `index.html` in a browser, or use VS Code Live Server.

## Before accepting real orders
1. Open `script.js`.
2. Set `WHATSAPP_NUMBER` to the restaurant's real WhatsApp number in international format without `+` (Kenya: `2547XXXXXXXX`).
3. Replace sample dishes, prices and descriptions with the confirmed menu.
4. Add the restaurant's confirmed address, opening hours and contact details.
5. Replace sample food photography with licensed images supplied or approved by the restaurant.

**Important:** Menu names, descriptions and prices are illustrative demo content. WhatsApp ordering is disabled until a real restaurant number is configured. This is a front-end concept; it does not process payments or store orders.

## Deploy to Vercel
Import the GitHub repository into Vercel and set the **Root Directory** to `asili-restaurant`. Keep the framework preset as **Other**. No build command or output directory is needed.

## Project structure
```
asili-restaurant/
├── assets/
│   └── favicon.svg
├── index.html
├── styles.css
├── script.js
└── README.md
```
