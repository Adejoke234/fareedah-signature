# Fareedah Signature

A fashion e-commerce website for **Fareedah Signature**, a bags, shoes, slippers and jewellery store in Osogbo, Iree and Igbajo, Osun State, Nigeria.

**Live website:** https://fareedah-signature.netlify.app

## The problem

The business sold mainly through WhatsApp and Instagram. Customers had to message repeatedly to ask about prices, colours, sizes and availability.

## The solution

A fast, mobile-friendly catalogue where customers can browse every product and enquire on WhatsApp with one tap, plus a private dashboard where the owner manages products herself, without needing a developer.

## Features

**For customers**
- Browse products by category: Bags, Shoes, Slippers and Jewellery
- Search products by name and filter by category
- Product details popup with multiple photos, price, colours, sizes and description
- "Ask on WhatsApp" button that opens a chat with the product name, price and photo already written
- Sold-out products are clearly marked
- Responsive design with a mobile menu

**For the business owner**
- Private dashboard (Sanity Studio) that works on phone and laptop
- Add, edit and delete products, and upload photos
- Set prices, sizes and colours, and mark items as sold out
- Changes appear on the website instantly

## Tech stack

- **React** (Vite)
- **Tailwind CSS v4**
- **Sanity** (headless CMS for the dashboard)
- **Netlify** (hosting)

## What I learned

- Building reusable React components and managing state with `useState` and `useEffect`
- Filtering and searching data with `.filter()` and `.map()`
- Connecting a React front end to a headless CMS and querying it with GROQ
- Writing a script to migrate existing products into the CMS
- Accessibility: semantic HTML, labels, keyboard support and the native `<dialog>` element
- Designing around a real client's brand colours and needs

## Run it locally

Website:

    npm install
    npm run dev

Dashboard:

    cd studio
    npm install
    npm run dev

## Author

Built by **Nabilat Ajoke**, frontend developer.
