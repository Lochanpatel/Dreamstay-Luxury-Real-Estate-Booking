🏠 Real Estate Booking System

A responsive real estate booking platform, designed to simplify property exploration and booking for users. The platform provides dynamic filtering, an interactive UI, and seamless navigation across devices.

🚀 Overview

DreamStay is a project that allows users to:

Search for properties by city, property type, and price range.

View detailed property listings with images and descriptions.

Book properties with a simple, user-friendly interface.

Enjoy a fully responsive layout optimized for mobile, tablet, and desktop devices.

🧩 Features

🔍 Property Search & Filters – Filter by city, price range, and property type.

🏘️ Property Listings – Display all available properties dynamically.

💬 Detailed View – Each property includes full details, images, and location info.

📱 Responsive Design – Optimized layout for all screen sizes.

⚡ Interactive UI – Smooth transitions and clean design for better UX.

Built the filtering and search functionality for dynamic property display.

Ensured cross-browser compatibility and optimized UI performance.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

   

## Network Testing

To validate behavior under different connection types:

1. Start the local server:
   ```bash
   npm run dev -- --host 0.0.0.0 --port 4173
   ```
2. Open Chrome DevTools → **Network** → choose throttling profiles (No throttling, Fast 4G, Slow 3G, Offline).
3. Reload the page and verify the hero heading and listings render on online profiles.
4. In offline mode, navigation is expected to fail unless offline caching is implemented.

Reference results from this repository are documented in `NETWORK_TEST_REPORT.md`.
