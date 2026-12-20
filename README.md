# Didarul Islam Rana — Portfolio

A multi-page static portfolio. No build step, works on GitHub Pages.

## Pages
- `index.html` Home (hero, stats, skills, packages, latest posts)
- `about.html` About, education, skills
- `experience.html` Work timeline
- `certifications.html` Certificate gallery with filters and a full-size viewer
- `research.html` Research interests, projects, publications
- `packages.html` Service / gift packages with order form
- `blog.html` and `post.html` Posts with search and tag filter
- `resume.html` CV download, page previews and a text version of the resume
- `contact.html` Contact details and message form

## How to update (everything is in `data/site.js`)
- **New job or role:** add an entry to `experience`.
- **New CV:** replace `assets/Didarul-Islam-Rana-CV.pdf` and the two preview images `assets/cv-page-1.jpg`, `assets/cv-page-2.jpg` (export each PDF page as a JPG). The CV on this site has the home address and references removed.
- **New certificate:** copy the image into `assets/certificates/`, then add an entry to `certifications` (title, issuer, date, category, image). Add `credentialUrl` to show a Verify button.
- **New paper:** add an object to `publications` (an example is in the file). It appears on the Research page with filters.
- **New blog post:** add an object at the top of `posts`.
- **New package:** add an object to `packages`. Visitors can order it for themselves or gift it.
- **Contact details, summary, skills:** edit the top of the file.

Search for `EDIT ME` in `data/site.js` for starter content that you should confirm or replace.

## Publish on GitHub Pages
Copy all files into your `didarulrana.github.io` repository (replacing the old files), commit and push.

## Blog: static pages and Bangla
Posts live in `data/site.js` (`posts`). Add a `bn: { title, excerpt, coverAlt, body }` object to a post to give it a Bangla version, and give it a `cover` image (SVG on the page plus a PNG of the same name for social share previews).
After adding or changing a post, run `node tools/build-posts.js` from the repo root. It writes the static pages `blog-<slug>.html` and `bn-blog-<slug>.html` (Open Graph tags, hreflang, structured data) and regenerates `sitemap.xml`.
