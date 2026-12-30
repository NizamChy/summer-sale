# Summer Sale

[![CI](https://github.com/NizamChy/summer-sale/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/summer-sale/actions/workflows/ci.yml)

A small practice shop with a coupon: spend TK 200 and the code SELL200 takes 20% off.

**[Live site](https://nizam-summer-sale.netlify.app)**

## Features

- Nine products in three groups.
- A coupon that fills up as the cart gets closer to TK 200.
- The discount follows the cart when products are added or removed.
- The cart is kept in the browser.
- Works on phones and with a keyboard.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Vitest, ESLint and Prettier. Hosted on Netlify. There is no server or database.

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/summer-sale.git
cd summer-sale
npm install
npm run dev
```

Open `http://localhost:5173`. No configuration is needed.

Nothing is really sold: "Make purchase" only shows a message.

## Changing the shop

Products, prices and the coupon are in `src/lib/shop.ts`. The rules for the discount are in `src/lib/cart.ts`.

## Checks

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

GitHub Actions runs the same checks on every pull request.
