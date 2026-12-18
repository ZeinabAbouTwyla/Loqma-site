لُقمة — Loqma sweets shop
=========================

How to open the site
--------------------
1. Unzip this folder.
2. Open index.html in any browser (double-click it). No server, no build step, nothing to install.
3. To put it online, upload the whole folder to any static host (GitHub Pages, Netlify, cPanel) and point it at index.html.

Pages
-----
index.html            Home: hero, categories, best sellers, box builder, story, visit.
products.html         The menu: all 18 products, category filter, search, sort.
product/<name>.html   18 product pages, one per product (photo, price, details, add to cart, WhatsApp order).
product.html          The same detail page driven by ?id=<product-id>; kept for direct links.
about.html            About the shop.
contact.html          Contact details, hours, map link, and a message form that opens WhatsApp.

Folders
-------
assets/css/style.css        All styling, one file.
assets/js/data.js           Shop settings (WhatsApp number, phone, email, socials, address) and the product list with both languages.
assets/js/app.js            Language switch, cart, filters, product rendering, box builder.
assets/img/                 Product and section photos, plus 560px versions used on cards.

Things to change for a real shop
--------------------------------
- assets/js/data.js, the SHOP block at the top: whatsapp number (digits only, with country code), phone, email, Instagram, Facebook, map link.
- The products themselves live in the same file, in PRODUCTS. Each has an Arabic and an English name, description and details.
- Photos: replace the files in assets/img/ keeping the same names, or edit the img field on each product.

Notes
-----
- Language: Arabic first, right to left. The globe icon switches the same page to English and flips the direction. The choice is remembered in the browser.
- Orders: the cart and every "order on WhatsApp" button open WhatsApp with the order already written out (items, quantities, total). Nothing is sent to a server, so there is no fake "order placed" message.
- Photos are from Unsplash under the Unsplash licence (free for commercial use).
- Design and build: Zeynab Abu Twyla.
