# Al Sodais Himalayan Shilajit

A responsive business website for **Al Sodais Himalayan Shilajit**, a brand selling Himalayan Shilajit in three forms: **resin, powder and capsules**. Customers can browse products, search and filter them, view details, and place an order through **WhatsApp** with the message already written.

The site is built with plain **HTML, CSS and JavaScript**. It has no frameworks, no build step and no database, so it can be hosted free on GitHub Pages.

---

## Table of Contents

1. [Overview](#overview)
2. [Contact and Owner](#contact-and-owner)
3. [Pages](#pages)
4. [Features](#features)
5. [Project Structure](#project-structure)
6. [How It Works](#how-it-works)
7. [Product Data](#product-data)
8. [How to Edit Business Details](#how-to-edit-business-details)
9. [How to Add or Change a Product](#how-to-add-or-change-a-product)
10. [Run the Website Locally](#run-the-website-locally)
11. [Deploy on GitHub Pages](#deploy-on-github-pages)
12. [Design and Responsiveness](#design-and-responsiveness)
13. [Accessibility and Quality](#accessibility-and-quality)
14. [Testing](#testing)
15. [Known Notes and Future Improvements](#known-notes-and-future-improvements)
16. [Credits](#credits)
17. [Disclaimer](#disclaimer)

---

## Overview

| Item | Details |
|------|---------|
| **Brand** | Al Sodais Himalayan Shilajit |
| **Owner / Developer** | Sodais Hamid |
| **Products** | Shilajit Resin, Shilajit Powder, Shilajit Capsules |
| **How customers order** | WhatsApp (Order Now buttons and the contact form) |
| **Pages** | 4 (Home, About, Products, Contact) |
| **Technologies** | HTML5, CSS3, JavaScript (ES6+) |
| **Font** | Poppins (Google Fonts) |
| **Hosting** | Static site, suitable for GitHub Pages |

The brand focuses on three things: **product quality**, **careful packaging** and **customer satisfaction**.

---

## Contact and Owner

**Owner:** Sodais Hamid

- 📱 **WhatsApp:** [03139386066](https://wa.me/923139386066)
- 📧 **Email:** [hamidsudais555@gmail.com](mailto:hamidsudais555@gmail.com)

---

## Pages

### 1. Home (`index.html`)
- **Hero section** with the brand name, a short introduction, a large banner image, and two buttons: *Shop Products* and *About Us*.
- **Our Products**: product cards loaded automatically from `data/items.json`.
- **Up close**: a photo section showing the resin, powder and capsules.
- **Why choose Al Sodais?**: three cards covering Quality, Careful packaging and Customer satisfaction.
- **What is Shilajit?**: a short explanation of Shilajit and the three forms offered.
- **How to order**: a three-step guide (choose a product, press Order Now, we reply and confirm).

### 2. About (`about.html`)
- Introduction to the brand and a banner image.
- **Our focus**: Product quality, Careful packaging, Customer satisfaction.
- **Our values**: honest product information, clean and careful packing, respect for every customer, easy ordering on WhatsApp.
- **Products at a glance**: a table listing each product, its category and how to order.
- **Learn more**: a link to general information about Shilajit on Wikipedia.

### 3. Products (`gallery.html`)
- **Search box** to find a product by name or category.
- **Category buttons**: All, Resin, Powder, Capsules.
- **Product cards** with image, category badge, description, pack size and price.
- **View Details** button that opens a pop-up window with a larger image, thumbnails and full information.
- **Order Now** button that opens WhatsApp with the product name already in the message.

### 4. Contact (`contact.html`)
- **Order on WhatsApp** button.
- **Contact details** section that shows only the details that have been filled in.
- **Order and enquiry form** with fields for name, phone, email, product and message. After validation, it opens WhatsApp with all the details filled in.

---

## Features

### Shopping and ordering
- Products are loaded dynamically from a JSON file.
- Live **search** and **category filter** on the Products page.
- **Product details pop-up** with image thumbnails.
- **WhatsApp ordering** from every Order Now button, the floating WhatsApp button and the contact form.
- If a price or pack size is not set, the site shows **"On request"** instead of an empty value.

### Forms and validation
The contact form checks every field before sending:
- Name must not be empty.
- Phone must be a valid number (at least 7 digits, `+`, spaces and dashes allowed).
- Email must be a valid email format.
- A product must be selected.
- A message must be written.

If anything is wrong, a clear error message appears on the page. If everything is correct, WhatsApp opens in a new tab with the message ready to send, and the form is cleared.

### User experience
- **Dark mode** toggle. The choice is saved in the browser and remembered on the next visit.
- **Mobile menu** that opens and closes with the Menu button.
- **Back to top** button that appears after scrolling down.
- **Floating WhatsApp button** on every page.
- **Sticky header** so navigation is always visible.
- **Footer year** updates automatically.

### Resilience
- If `data/items.json` cannot be loaded (for example when a page is opened by double-clicking the file), the site falls back to a built-in backup product list so the products still appear.

---

## Project Structure

```
cs181-website-2602949/
├── index.html          # Home page
├── about.html          # About page
├── gallery.html        # Products page (search, filter, details)
├── contact.html        # Contact and order form
├── README.md           # This file
│
├── css/
│   └── style.css       # All styling (variables, layout, dark mode, responsive rules)
│
├── js/
│   └── app.js          # All JavaScript (site settings, products, forms, UI features)
│
├── data/
│   └── items.json      # Product list (name, category, price, size, image, description)
│
└── images/
    ├── main-home.png   # Home page hero banner
    ├── about.png       # About page banner
    ├── resin.webp      # Resin product image (used on the site)
    ├── powder.webp     # Powder product image (used on the site)
    ├── capsules.webp   # Capsules product image (used on the site)
    └── *.jpg           # Original JPG versions of the product photos
```

---

## How It Works

### Shared code (runs on every page)
`js/app.js` is loaded on all four pages. It handles:
- The footer year.
- The mobile menu (`classList.toggle`).
- Dark mode, saved with `localStorage`.
- The Back to top button (`window.scrollY` and `window.scrollTo`).
- All WhatsApp links (any link with the class `whatsapp-link`).

### Products
1. `loadProducts()` fetches `data/items.json` using `fetch` with `async/await` and `try/catch`.
2. If loading fails, it returns the `backupProducts` list instead.
3. `createCard()` builds each product card with `createElement` and `textContent`.
4. On the Home page, all products are shown as featured cards.
5. On the Products page, `Array.filter` combines the search text and the selected category.

### WhatsApp ordering
Links are built in the format:

```
https://wa.me/<whatsapp-number>?text=<encoded message>
```

- **Order Now** sends: *"Hello, I would like to order: Shilajit Resin."* (with the product name).
- **General WhatsApp buttons** send: *"Hello, I would like to order from Al Sodais Himalayan Shilajit."*
- **The contact form** sends the customer's name, product, phone, email and message.

### Styling
- All colors are **CSS variables** defined in `:root`. Dark mode overrides them with the `body.dark` class, so the whole site changes theme from one place.
- Layout uses **Flexbox** (navigation) and **CSS Grid** (product cards).

---

## Product Data

Products live in `data/items.json`. Each product looks like this:

```json
{
  "id": 1,
  "name": "Shilajit Resin",
  "category": "Resin",
  "price": null,
  "size": "Contact for available sizes",
  "image": "images/resin.webp",
  "description": "Premium Himalayan Shilajit in natural resin form...",
  "gallery": ["images/resin.webp"]
}
```

| Field | Meaning |
|-------|---------|
| `id` | Unique number for the product |
| `name` | Product name shown on the card |
| `category` | `Resin`, `Powder` or `Capsules` (used by the filter buttons) |
| `price` | A number such as `1500`, shown as *Rs. 1,500*. Use `null` to show *On request* |
| `size` | Pack size such as `"50 g"` |
| `image` | Main product image path |
| `description` | Short description shown on the card and in the details window |
| `gallery` | List of extra image paths shown as thumbnails in the details window |

Current products: **Shilajit Resin**, **Shilajit Powder** and **Shilajit Capsules**. Prices are currently set to *On request*.

---

## How to Edit Business Details

Open `js/app.js`. The settings are at the very top, in the `SITE` block:

```js
const SITE = {
  whatsapp: "923139386066",   // digits only, with country code, no + or spaces
  phone: "0313 9386066",
  email: "hamidsudais555@gmail.com",
  address: ""                  // leave empty to hide it
};
```

- Any value left as `""` is hidden on the website.
- The WhatsApp number must be written **with the country code and no `+`** (Pakistan: `92` followed by the number without the leading `0`).
- Phone and email appear automatically on the Contact page.

---

## How to Add or Change a Product

1. Add the product photo to the `images/` folder (WebP or JPG).
2. Open `data/items.json` and add a new product object, or edit an existing one.
3. Set `category` to `Resin`, `Powder` or `Capsules`. To use a new category, also add a matching button in `gallery.html` with `data-category="YourCategory"` and an option in the product dropdown in `contact.html`.
4. Update the `backupProducts` list in `js/app.js` so it matches `items.json`. It is only used when the JSON file cannot be loaded.

---

## Run the Website Locally

The Products and Home pages use `fetch` to read `items.json`, which browsers block on plain `file://` pages. The site still works through the backup list, but to test the real data use a small local server:

**Option 1: Python**
```bash
cd cs181-website-2602949
python -m http.server 8000
```
Then open `http://localhost:8000`.

**Option 2: VS Code**
Install the *Live Server* extension, right-click `index.html`, and choose *Open with Live Server*.

---

## Deploy on GitHub Pages

1. Upload all files to your GitHub repository, with `index.html` in the root folder.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then click **Save**.
5. After a minute, your site is live at:

```
https://<your-github-username>.github.io/<repository-name>/
```

---

## Design and Responsiveness

The site is **mobile-first** and adapts to three screen sizes:

| Screen width | Layout |
|--------------|--------|
| Under 600px (phone) | Single-column cards, collapsible Menu button |
| 600px and up (tablet) | Full navigation bar, 2-column product cards |
| 900px and up (desktop) | 3-column product cards, wider spacing |

**Color theme:**
- Light mode: warm off-white background, deep green header, gold accent.
- Dark mode: dark charcoal background with soft green links.

---

## Accessibility and Quality

- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`, `figure`).
- Every image has descriptive `alt` text.
- Every form field has a proper `<label>`.
- Error messages use `role="alert"` so screen readers announce them.
- The details window uses the native `<dialog>` element and closes with the Close button or by clicking outside it.
- External links open safely with `rel="noopener"`.
- Link colors follow the LVHA order (link, visited, hover, active).

---

## Testing

- Tested in **Chrome** and **Firefox**.
- Tested in browser DevTools device mode at **360px** width for mobile.

Before publishing, it is a good idea to:
- Click every Order Now button and confirm WhatsApp opens with the right message.
- Submit the contact form with empty and wrong values to check the error messages.
- Check the site in both light and dark mode.
- Run the pages through the [W3C HTML Validator](https://validator.w3.org/).

---

## Known Notes and Future Improvements

- **Image size:** `main-home.png` and `about.png` are each about 2.5 MB, which can make the first load slow on mobile data. Converting them to WebP will make the site noticeably faster.
- **Unused images:** The `.jpg` product photos in `images/` are not used by the pages (the site uses the `.webp` versions). They can be kept as originals or removed.
- **Prices and pack sizes:** These are currently shown as *On request*. Add them in `data/items.json` when ready.
- **Ideas for later:** customer reviews, an Instagram or Facebook link, a business address, and a product price list.

---

## Credits

- **Built by:** Sodais Hamid (roll number 2602949), CS181 web project.
- **Font:** [Poppins](https://fonts.google.com/specimen/Poppins) from Google Fonts.
- **Images:** Original illustrations created for this project. They can be replaced with real product photos.

---

## Disclaimer

Shilajit is a natural supplement and is not intended to diagnose, treat, or cure any disease. Please consult a doctor before use, especially if you are pregnant, nursing, or on medication.

---

© 2026 Al Sodais Himalayan Shilajit. All rights reserved.
