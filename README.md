# InkHollow Studio Portfolio Website

A responsive single-page portfolio website designed for **InkHollow Studio**, a freelance illustration and character design brand. The website showcases artwork, services, pricing packages, and provides a contact form for commission inquiries.

## Features

* Fixed navigation with smooth scrolling
* Custom SVG logo
* Hero section with call-to-action
* Responsive portfolio gallery with hover overlays
* About section with illustrator biography
* Pricing section with three service packages
* Contact form with JavaScript form handling
* Fade-in animations using Intersection Observer
* Mobile-friendly design
* Dark theme aesthetic
* Responsive breakpoints for desktop, tablet, and mobile devices

## Technologies Used

* HTML5
* CSS3
* JavaScript (Vanilla JS)

## Project Structure

```text
InkHollow-Studio/
│
├── index.html
├── style.css
├── script.js
│
└── assets/
    ├── logo.svg
    ├── portrait.webp
    ├── artwork-1.webp
    ├── artwork-2.webp
    ├── artwork-3.webp
    ├── artwork-4.webp
    ├── artwork-5.webp
    ├── artwork-6.webp
    ├── artwork-7.webp
    ├── artwork-8.webp
    └── artwork-9.webp
```

## Installation

1. Download or extract the project files.
2. Open the project folder.
3. Double-click `index.html` or open it in your preferred browser.

No build process or dependencies are required.

## Responsive Design

The website has been optimized for:

* Desktop (1200px and above)
* Laptop (1024px and above)
* Tablet (768px)
* Mobile (480px)
* Small Mobile (360px and below)

## Contact Form

The contact form currently uses JavaScript to log submitted form data to the browser console.

Example:

```javascript
console.log({
  name,
  email,
  project,
  message
});
```

No backend or database integration is included.

## Customization

### Change Pricing

Edit the pricing values inside `index.html`.

### Replace Artwork

Replace placeholder images inside the `/assets` directory while maintaining optimized file sizes.

### Change Colors

Modify the CSS variables in `style.css`:

```css
:root{
  --bg:#0f1115;
  --card:#1b1f27;
  --accent:#ff6b35;
  --text:#ffffff;
  --muted:#b0b3b8;
}
```

## Performance Notes

* Optimized for lightweight loading.
* Recommended image format: WebP.
* Keep total asset size under 2 MB for best performance.

## Browser Support

* Google Chrome
* Microsoft Edge
* Mozilla Firefox
* Safari
* Opera

## Author

Developed for InkHollow Studio Portfolio Project.

Version 1.0
