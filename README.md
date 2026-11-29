# Drive Wave – Car Rental Website

A responsive car rental website for a fictional brand, **Drive Wave**, built with HTML and CSS (plus a small amount of vanilla JavaScript for interactivity). It was developed as part of a web development internship at **PC Health Care** (July 2023 – Aug 2023) and deployed on **Netlify**.

🔗 **Live site:** (https://drive-wave.netlify.app)

## Overview

The goal of the project was to build a clear, user-friendly interface for browsing and booking rental cars. It focuses on solid HTML structure and CSS styling, and is organized into separate, easy-to-navigate pages.

## Features

- **Landing page** with hero section and booking form (location, pickup date, return date)
- **How it works** – rent a car in 3 easy steps
- **Car listings** – a grid of rental cars with year, name, price and a "Rent Now" button
- **About** and **customer reviews** sections
- **Newsletter** sign-up form
- **Sign Up / Sign In pages** (placeholder forms, no backend)
- **Responsive design** – layouts for desktop, tablet and mobile
- **Mobile navigation menu** with keyboard support
- **Form validation** – past dates are blocked and the return date can't be before the pickup date
- **Accessibility basics** – semantic HTML, ARIA labels, alt text, focus styles

## Tech Stack

| Area        | Technology                                          |
| ----------- | --------------------------------------------------- |
| Structure   | HTML5                                               |
| Styling     | CSS3 (custom properties, flexbox, grid, media queries) |
| Behaviour   | Vanilla JavaScript (menu, date validation, forms)   |
| Icons/Fonts | Boxicons and Google Fonts (via CDN)                 |
| Hosting     | Netlify                                             |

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

No installation or build step is required.

1. Clone or download this repository:
   ```bash
   git clone https://github.com/PrajienKanth/Car-Rental.git
   cd Car-Rental
   ```
2. Open `index.html` in your browser, **or** serve it locally:
   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```

An internet connection is needed for the icons (Boxicons) and the Poppins font. Without it the page still works, but icons, including the mobile menu button, won't display.

## Deployment

The site is static, so it can be hosted anywhere. It is deployed on Netlify:

1. Push the project to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select the repository.
3. Leave the build command empty and set the publish directory to the project root (`/`).
4. Deploy.

## Known Limitations / Next Steps

- The booking form only adds the search terms to the URL; it does not filter cars.
- "Rent Now" buttons link back to the top of the page; there is no checkout flow.
- All cars show the same placeholder price (`999 | Day`) with no currency symbol.
- Sign Up, Sign In and Newsletter are demo forms and aren't connected to a backend.
- Social and app store links point to the generic home pages of those sites.

## License

No license specified. Add one (for example MIT) before reusing or distributing.
