# LAYALI — Arabian Dining Website

A premium restaurant ordering and management website with an **English-only interface** and a visual identity inspired by Saudi Arabia and the Gulf.

## Visual direction
- Deep maroon, antique gold, warm ivory and dark walnut palette
- English-only navigation, menu, checkout and staff dashboard
- Left-to-right layout and English typography
- Arabian geometric motifs inspired by traditional woven carpets
- Brass pendant-lantern details and a camel caravan silhouette
- Editorial food photography and premium restaurant presentation

## Features
- Responsive landing page, menu, categories and search
- Recommended dishes and charcoal-grill / mandi menu sections
- Animated menu cards, cart drawer and checkout
- Quantity controls, order totals and demo estimated tax
- Customer order form and confirmation
- Demo staff login: `admin123`
- Admin dashboard to add, edit, hide/show and delete menu items
- View orders and update order status
- Browser local storage for demo menu and orders

## Run locally
1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

To test a production build, run `npm run build`, then `npm start`.

## Customise before launch
Update the restaurant address, phone number, opening hours, delivery threshold, prices and menu photography in `app/page.jsx`. The current food photos are hosted image URLs and require internet access. Replace them with your restaurant's own licensed photography for launch.

## Important prototype limitations
This is a front-end MVP, not a production-ready restaurant system. Menu and order data are stored in the current browser only. Staff login is demo-only and client-side. No shared database, secure authentication, online payment gateway, kitchen display, POS, delivery dispatch or WhatsApp/SMS notifications are connected. Add a secure backend, server-side authorization, validated tax rules and payment integration before accepting real orders.
