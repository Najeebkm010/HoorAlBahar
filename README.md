# Hoor Al Bahar Website

This is a static, single-page luxury brochure site for Hoor Al Bahar.

## Files

- `index.html` - page structure and content
- `styles.css` - all presentation and responsive layout
- `script.js` - mobile menu, scroll reveals, and Web3Forms submission
- `img/` - site photography
- `logo/` - brand logo
- `favicon/` - favicon and app icons

## Web3Forms Setup

The contact form is wired to Web3Forms.

1. Create a free access key at https://web3forms.com
2. Open `index.html`
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your real key
4. Publish the site again

The form submits without a page reload and shows an inline success or error message.

## Swapping Images

The current images are stored locally in `img/`.

- `hero.jpg`
- `about-artisan.jpg`
- `dates.jpg`
- `nuts.jpg`
- `chocolate-closeup.jpg`
- `workshop.jpg`
- `nuts-bowls.jpg`
- `dates-arrangement.jpg`

Replace the files in `img/` with your own photography when available.

## Deployment

Because this is a static site, you can deploy it anywhere that serves HTML files.

Simple options:

- Drag-and-drop the folder into Netlify
- Upload the files to any shared hosting or cPanel account
- Put the files in a GitHub repo and connect it to Netlify or another static host

## Notes

- The site is mobile-first and fully responsive.
- The navigation uses smooth scrolling and a mobile overlay menu.
- Scroll-reveal animations are handled with a lightweight Intersection Observer.
