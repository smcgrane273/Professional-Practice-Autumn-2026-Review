# Design in Practice

Autumn 2026 semester review of the Professional Practice Series at Pratt Institute, Graduate Communications Design.

The website includes eight conversations, event posters and photographs, attendance estimates, informal student feedback, reflections and Spring 2027 plans. It uses the original illustrated characters, responsive layouts and reduced-motion support.

## Open locally

No build or installation is required. Open `dist/index.html`, or run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Visit http://127.0.0.1:8000/.

## Edit

- `dist/content.js`: copy, dates, image captions and professional background references.
- `dist/script.js`: page structure and interactions.
- `dist/review.css`: editorial layout refinements.
- `dist/characters.js` and `dist/characters.css`: illustration animation.
- `dist/assets/`: original posters, photographs and illustrations.

Student feedback is summarized from informal conversations, not presented as direct quotations. Attendance figures are observational estimates. Spring visit statuses distinguish agreed hosts from invitations and developing plans.

## PDF

The latest continuous, single-page PDF is in [output/pdf/Design in Practice - Continuous Review.pdf](output/pdf/Design%20in%20Practice%20-%20Continuous%20Review.pdf). All conversation and spring initiative sections are expanded.

## Hosting

The `dist` directory is a complete static website. For GitHub Pages, publish `dist` as the site artifact, or use the repository root with the included redirect to `dist/`.

Artwork, photography and font files retain their respective ownership. No redistribution license is granted by this repository.
