# Portfolio (GSAP)

A personal portfolio website for **Monu**, a Full-Stack Developer. It has an animated loader, scroll animations built with GSAP, and a layout that adapts to laptops, tablets and phones.

## Sections

| Section | What it shows |
| --- | --- |
| Hero | Intro, name, short bio, **Download CV** button and portrait |
| About | Sketch portrait with a short personal introduction |
| Skills | Front-end, back-end and programming-language icons |
| Projects | Clickable project screenshots linking to the live sites |
| Education | Timeline of diploma, 12th and 10th |
| Contact | Contact details, social links and a message form |

## Tech stack

- **HTML5** and **CSS3** (Flexbox, media queries, `clamp()`)
- **JavaScript** (vanilla)
- **[GSAP 3](https://gsap.com/)** and **ScrollTrigger** (loaded from the jsDelivr CDN)
- **[Remix Icon](https://remixicon.com/)** for the navigation icons
- **[Font Awesome](https://fontawesome.com/)** for the social icons
- **Google Fonts**: Libre Baskerville

No build step or package install is needed.

## Features

- Page-load intro: a loader slides away, then the hero content animates in
- Scroll-based animations for the About, Skills and Projects sections
- Floating side navigation on desktop that becomes a bottom bar on tablets and phones
- Project cards that expand on hover on desktop and stack on mobile
- Fully responsive layout (see below)

## Responsive design

| Screen width | Layout |
| --- | --- |
| Above 1200px | Full desktop layout |
| 901px to 1200px | Small laptops: slightly smaller headings and spacing |
| 900px and below | Tablets and phones: stacked sections, bottom navigation bar |
| 600px and below | Phones: tighter spacing and smaller headings |
| 380px and below | Very small phones: smallest text and icon sizes |

`script.js` uses `gsap.matchMedia()`, so desktop gets the scrubbed scroll effects and smaller screens get a simple fade-in as each element scrolls into view.

## Project structure

```
.
├── index.html
├── style.css
├── script.js
├── README.md
├── WhatsApp Image 2026-08-11 at 11.19.46 PM.png   # hero portrait
├── WhatsApp Image 2026-08-12 at 1.29.23 AM.png    # about portrait
└── img/
    ├── (skill icons)
    ├── (project screenshots)
    └── resume (2).pdf
```

## Run locally

1. Download or clone the project.
2. Open `index.html` in your browser.

An internet connection is needed because GSAP, the icon libraries and the Google font load from CDNs.

For live reload, use the **Live Server** extension in VS Code, or run this in the project folder:

```bash
npx serve
```

## Customize

- **Text and links:** edit `index.html` (bio, education, contact details, social media links).
- **Photos:** replace the two portrait images and keep the same file names, or update the `src` paths in `index.html`.
- **Projects:** add a `.project-card` block in the Projects section with your screenshot and live link.
- **Resume:** replace the PDF in `img/` and update the `href` on the **Download CV** button.
- **Colors and sizes:** change the values in `style.css`. The responsive rules are at the bottom of the file.
- **Animations:** timing and effects are in `script.js`.

## Tips

- Avoid spaces in file names (for example `resume (2).pdf`). Some hosts handle them badly, so use names like `resume.pdf` and update the paths.
- The page needs `img/` next to `index.html`. Missing files there show up as broken images.

## Deployment

The site is static, so you can host it for free on Vercel, Netlify or GitHub Pages. Upload the whole folder, including `img/`.

## Author

Built by **Monu**. Use the contact form section on the site to get in touch.
