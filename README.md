# Luma — E-commerce Website

A complete e-commerce website for **Luma**, a sportswear brand founded in 2002 that sits between luxury and affordable. The full journey works, from landing page to order confirmation.

**Live site (Vercel):** https://luma-ecommerce-gold.vercel.app/

**Live preview (GitHub Pages):** https://mayankpureflow63.github.io/luma-ecommerce/

**Source code:** https://github.com/mayankpureflow63/luma-ecommerce

## Run it locally

No build step and no dependencies: it is plain HTML, CSS and JavaScript.

```powershell
python -m http.server 5510
```

Then open http://localhost:5510. You can also host the folder on any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## Pages (8)

| Page | File | Includes |
|---|---|---|
| Landing | `index.html` | Hero, featured categories, best sellers / new arrivals tabs, brand story, values, newsletter sign-up |
| Shop | `shop.html` | Product grid, filters (category, size, colour, price, on sale, in stock), sorting, search, active-filter chips, designed no-results state |
| Product detail | `product.html?id=…` | Image gallery (thumbnails, arrows, swipe), full specifications, size and colour selection, quantity, add to cart, add to wishlist, related products |
| About Us | `about.html` | Story since 2002 (timeline), luxury-meets-affordable positioning, brand values |
| Wishlist | `wishlist.html` | Saved products, choose size and colour, move to cart, remove, designed empty state |
| Cart | `cart.html` | Line items, quantity change, remove, move to wishlist, subtotal and savings, free-shipping progress, proceed to checkout, designed empty state |
| Checkout | `checkout.html` | Contact details, shipping address, shipping method, payment method (card / UPI / cash on delivery, demo mode), validated fields with an error summary, order summary |
| Thank-you | `thank-you.html` | Order confirmation, order number, delivery estimate, address and payment, order summary, continue shopping |

All pages share one header (logo, navigation with categories menu, search, wishlist and cart icons with live counts) and one footer. Both are rendered from `assets/js/core.js`.

## Product categories (12)

1. T-Shirts *(required)*
2. Shirts *(required)*
3. Pants *(required)*
4. Jeans *(required)*
5. Shoes *(required)*
6. Socks *(required)*
7. Hoodies & Sweatshirts
8. Jackets
9. Shorts
10. Activewear (leggings, sports bras, training tops)
11. Bags
12. Caps

There are **53 products** (4–5 per category). Every product has a name, category, INR price (with a sale price where relevant), 2 images, a 2–3 line description, sizes, colours, material, fit, care instructions, stock status and a unique SKU (`LM-<CAT>-<NNN>`).

## Functional rules covered

- Cart and wishlist are saved in `localStorage`, so they survive a refresh. They also stay in sync across open tabs.
- Header counts update the moment something is added or removed.
- Checkout validates email, Indian mobile number, name, address, city, state, 6-digit PIN, card number (Luhn check), expiry (must be in the future), CVV and UPI ID. Errors are clear and shown inline, with a summary at the top.
- Payment runs in **demo mode only**. Test card: `4242 4242 4242 4242`, any future expiry, any CVV. Test UPI: `test@okluma`.
- Empty cart, empty wishlist, no search results, unknown product and no recent order all have designed states.
- Out-of-stock products show "Sold out". Their add-to-cart button is disabled, and the store refuses to add them.
- Responsive from 320 px phones to very large monitors. Content width is capped at 1440 px (1600 px on screens 1920 px and wider). No horizontal scrolling. Checked at 320, 375, 768, 1024, 1440 and 2200 px.

## Design decisions & assumptions

- **Colour:** white and black carry the design. Lilac `#B9A5F3` is used only as an accent: primary buttons, badges, highlights, hover states and focus details. Lilac text on white fails contrast, so lilac is used as a background (with black text) and never as a text colour on white. A deeper purple appears only on focus rings and small discount labels.
- **Typography:** *Archivo* (expanded width, bold) for headings, to match the bold, wide logo wordmark. *Inter* for body text.
- **Logo:** the supplied SVGs are used exactly as provided: the black version in the header and the white version in the footer. They are not stretched or recoloured.
- **Imagery:** every product has two studio photos made in ChatGPT, front and back or side and detail. The backdrop in each one is corrected to exactly `#ECEBE8`, so all products sit on an identical background. They are served from `assets/img/products/` as 900×1125 and 450×563 WebP. The home and About hero images were also made in ChatGPT. The brand-story and About section photos are royalty-free Unsplash images.
- **Shipping:** standard delivery costs ₹99 and is free over ₹2,999; express delivery costs ₹249. Prices include taxes.
- **Stock:** stock is tracked per product, not per size. A few products are deliberately out of stock to show that state.
- **No backend:** orders are stored only in the browser (`localStorage`). No data is sent anywhere.
- Brand facts on the About page (Bengaluru studio, timeline, customer numbers) are realistic sample content written for this project.

## Structure

```
index.html  shop.html  product.html  about.html
wishlist.html  cart.html  checkout.html  thank-you.html
assets/
  css/styles.css          design system + all page styles
  js/data.js              categories + product catalogue
  js/core.js              store (cart, wishlist), header/footer, cards, toasts
  js/home.js  shop.js  product.js  wishlist.js  cart.js  checkout.js  thankyou.js
  img/logo-black.svg  logo-white.svg  favicon.svg
```
