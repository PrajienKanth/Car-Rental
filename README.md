<div align="center">

<img src="img/jeep.png" alt="Drive Wave logo" width="90">

# Drive Wave

**A responsive car rental website, built with HTML, CSS and vanilla JavaScript**

[![Live Demo](https://img.shields.io/badge/Live_Demo-drive--wave-fe5b3d?style=for-the-badge&logo=netlify&logoColor=white)](https://drive-wave.netlify.app)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

<img src="docs/screenshot.png" alt="Drive Wave landing page" width="850">

[Overview](#-overview) • [Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Deployment](#-deployment) • [Roadmap](#-roadmap)

</div>

---

## 📖 Overview

Drive Wave is a fictional car rental brand. The goal was a clear, user-friendly interface for browsing and booking rental cars, with solid HTML structure and CSS styling.

> Developed during a web development internship at **PC Health Care** (July 2023 – August 2023) and deployed on **Netlify**.

## ✨ Features

| | Feature | Description |
|---|---|---|
| 🏠 | **Landing page** | Hero section with a booking form (location, pickup date, return date) |
| 🧭 | **How it works** | Rent a car in 3 easy steps |
| 🚗 | **Car listings** | Grid of rental cars with a filter by year |
| ⭐ | **Reviews** | About section and customer reviews |
| 📬 | **Newsletter** | Sign-up form (demo) |
| 📱 | **Responsive** | Desktop, tablet and mobile layouts, with a keyboard-friendly menu |
| ✅ | **Validation** | Past dates are blocked; return date can't be before pickup |
| ♿ | **Accessibility** | Semantic HTML, ARIA labels, alt text, focus styles |

## 🛠 Tech Stack

| Area | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, flexbox, grid, media queries) |
| Behaviour | Vanilla JavaScript (menu, date validation, filter, forms) |
| Icons / Fonts | Boxicons and Google Fonts (via CDN) |
| Hosting | Netlify |

## 📁 Project Structure

```
Car-Rental/
├── index.html      # Main page
├── css/
│   └── style.css   # All styling
├── js/
│   └── script.js   # Menu, date validation, filter, forms
├── img/            # Logo, hero, car and review images
└── docs/           # README screenshot
```

## 🚀 Getting Started

No installation or build step is required.

```bash
git clone https://github.com/PrajienKanth/Car-Rental.git
cd Car-Rental
python3 -m http.server 8000
# then visit http://localhost:8000
```

You can also open `index.html` directly in your browser.

> **Note:** An internet connection is needed for Boxicons and the Poppins font. Without it, icons (including the mobile menu button) won't display.

## 🌐 Deployment

1. Push the project to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select the repository.
3. Leave the build command empty and set the publish directory to the project root (`/`).
4. Deploy.

## 🗺 Roadmap

- [ ] Add Sign Up and Sign In pages (the header links to them, but the files are not in the repository)
- [ ] Make the booking form filter cars (it only adds the search terms to the URL)
- [ ] Add a checkout flow for **Rent Now**
- [ ] Set real prices with a currency symbol (all cars show `999 | Day`)
- [ ] Connect the newsletter to a backend
- [ ] Replace generic social and app store links

## 📄 License

No license specified. Add one (for example MIT) before reusing or distributing.

---

<div align="center">

Made by [PrajienKanth](https://github.com/PrajienKanth)

</div>
