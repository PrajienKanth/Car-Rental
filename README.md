# Drive Wave – Car Rental Website

A responsive, front-end-only landing page for a fictional car rental service, **Drive Wave**. Built with plain HTML, CSS and JavaScript – no build step, no dependencies to install.

## Features

- **Responsive layout** – desktop, tablet and mobile breakpoints (1100px / 850px / 600px / 380px)
- **Mobile navigation menu** – keyboard accessible; closes on link click, outside click, `Esc` and when resizing to desktop
- **Booking form** – location, pickup and return dates, with validation:
  - past dates are blocked
  - the return date can't be earlier than the pickup date
- **Page sections** – hero, "How it works" (3 steps), car listings, about, customer reviews, newsletter, footer
- **Newsletter form** – validates the email address (demo only, nothing is sent)
- **Sign Up / Sign In pages** – placeholder forms (demo only, no backend)
- **Accessibility** – semantic HTML, ARIA labels, focus styles, alt text, reduced-motion support
- Footer copyright year updates automatically

## Project Structure

```
Car-Rental/
├── index.html      # Main page
├── signin.html     # Sign In page (placeholder)
├── signup.html     # Sign Up page (placeholder)
├── css/
│   └── style.css   # All styling
├── js/
│   └── script.js   # Menu, date validation, form handling
└── img/            # Logo, hero, car and review images
```

## Getting Started

No installation needed. Either:

1. Open `index.html` directly in your browser, **or**
2. Serve it locally:

   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```

An internet connection is needed for the icons ([Boxicons](https://boxicons.com/) CDN) and the Poppins font (Google Fonts). Without it the page still works, but icons (including the mobile menu button) won't display.

## Tech Stack

- HTML5
- CSS3 (custom properties, flexbox/grid, media queries)
- Vanilla JavaScript (ES6)
- Boxicons and Google Fonts via CDN

## Testing

The site was checked in headless Chrome (Playwright) at 400px, 768px and 1280px widths. Checks covered:

- no JavaScript errors and no missing local files (images, CSS, JS, hero background)
- date validation and booking form submission
- newsletter validation
- mobile menu open/close behaviour
- no horizontal overflow at any tested width
- all navigation links resolve

## Known Limitations / Ideas for Next Steps

- The booking form only adds the search terms to the URL; it does not filter or search cars.
- "Rent Now" buttons link back to the top of the page; there is no checkout flow.
- All cars currently show the same placeholder price (`999 | Day`) with no currency symbol.
- Sign Up, Sign In and Newsletter are not connected to a backend.
- Social and app store links point to the generic home pages of those sites.

## License

No license specified. Add one (for example MIT) before reusing or distributing.
