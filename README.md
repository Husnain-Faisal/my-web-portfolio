# HUSNAIN.DEV: Career-Based Portfolio

A responsive portfolio for an aspiring full-stack web developer, built with HTML5,
CSS3 and vanilla JavaScript. No frameworks, no backend, no database.

## Folder structure

```
My-Portfolio/
├── index.html            All 12 portfolio modules on one page
├── 404.html              Page-not-found page
├── css/
│   ├── style.css         Colors, layout and components
│   └── responsive.css    Tablet and mobile rules
├── js/
│   └── script.js         Menu, filters, form validation, scrolling
├── assets/
│   ├── images/           Profile and project images
│   ├── icons/            Optional icons
│   └── resume.pdf        Resume
└── README.md
```

## Modules and where to find them

| Module | Section id |
|---|---|
| 1 Home | `#home` |
| 2 About | `#about` |
| 3 Career Pathway | `#career` |
| 4 Skills | `#skills` |
| 5 Education | `#education` |
| 6 Project Gallery (with filters) | `#projects` |
| 7 Case Studies | `#case-studies` |
| 8 Career Roadmap | `#roadmap` |
| 9 Resume and Profiles | `#resume` |
| 10 Learning Journal | `#journal` |
| 11 Contact | `#contact` |
| 12 Navigation and utilities | header, footer, back-to-top, `404.html` |

## Review before publishing

- Confirm that the education dates, roadmap, contact details, and resume are current.
- Check each project description against its source code. The C++ project cards use
  illustrations; the linked repositories contain screenshots of the console programs.
- Add journal entries only when you have specific experiences and dates to share.
- Review the page and resume together so their details stay consistent.

## Run locally

1. Unzip the download.
2. In VS Code choose **File > Open Folder** and select `My-Portfolio`.
3. Open `index.html` in a browser (double-click it, or use the Live Server extension).
4. After editing, save and refresh.

## Upload to GitHub

1. Create a new **public** repository on GitHub, for example `My-Portfolio`.
2. In the VS Code terminal, inside `My-Portfolio`, run:

```
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/My-Portfolio.git
git push -u origin main
```

Make small commits as you change things. The brief asks for a meaningful history.

## Deploy with GitHub Pages

1. Repository **Settings > Pages**.
2. Under **Build and deployment** choose **Deploy from a branch**.
3. Select branch `main`, folder `/ (root)`, then **Save**.
4. Your site will be at `https://YOUR-GITHUB-USERNAME.github.io/My-Portfolio/`.
   GitHub Pages shows `404.html` automatically for unknown pages.

## How to extend it

- **New project:** copy one `<article class="card project-card">` and one
  `<details class="case-study">` block in `index.html`. Give the card a `data-tags`
  value. For a new filter, add a button with the same `data-filter` value.
- **New journal entry:** copy one `<article class="card journal-entry">`.
- **New skill:** copy one `<li>` inside a `skill-list`.

## Contact form

This form validates input but does not send or store messages. The page says so;
use the direct email link to contact the portfolio owner.

## Testing

No automated test suite is included. Before publishing, check the page in a
desktop and mobile browser, exercise the menu and project filters, and confirm
that form validation works and clearly reports that messages are not sent.

## AI assistance and acknowledgements

AI assistance was used while creating the code and draft portfolio text. Project
details should be checked against the linked repositories, and this assistance
should be disclosed as required by course policy. No external libraries or
templates are used.
