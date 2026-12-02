# Salesforce Portfolio

Pablo Yuri's professional portfolio presents Salesforce experience, technical skills, credentials and the NexusCloud personal project. The site uses semantic HTML, CSS custom properties, vanilla JavaScript ES modules, JSON and SVG. It runs as static files with no build step or application dependencies.

## Run locally

From the repository root, serve the files over HTTP with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/) or [NexusCloud](http://127.0.0.1:8000/projects/nexuscloud/). Use `python3` or `py` if that is how Python is installed on your machine. Stop the server with Ctrl+C. ES modules and translation requests require HTTP.

## Source layout

| Location | Responsibility |
| --- | --- |
| `index.html` | Professional profile, experience, skills, certifications, personal projects and contact |
| `projects/nexuscloud/index.html` | Proposed architecture, four modules, data model, workflows, security and roadmap |
| `css/variables.css` and `css/site.css` | Color tokens, shared layout, components and responsive rules |
| `js/` | Theme preferences, navigation, translations and optional project links |
| `locales/` | English dictionaries keyed by page |
| `assets/` | SVG favicon, share image and public Portuguese résumé |
| `docs/` | [Development guide](docs/DEVELOPMENT_GUIDE.md), project status, owner inputs and GitHub Pages setup |

The HTML holds the Portuguese content for indexing and access without JavaScript. Elements marked with `data-i18n`, `data-i18n-content` or `data-i18n-aria-label` have matching English entries in the corresponding page dictionary. The application defaults to Brazilian Portuguese and dark mode. Only `portfolio-theme` and `portfolio-language` are stored locally. The pre-style preference script restores the theme before CSS is applied.

## Add a project

1. Add a semantic card inside `#projects .project-grid` with a description, technologies, status and relative link to the detail page.
2. Create `projects/<slug>/index.html`, reuse the shared header and page layouts, and set `data-page="<slug>"` on the main element.
3. Add `locales/<slug>.en.json` with the detail page's translation keys. Add the card's translation keys to `locales/home.en.json`.
4. If the project has verified HTTPS demo or source URLs, set them in `js/config.js` and add the corresponding `data-project-link` slots to the page. Align the public status copy with the verified state.
5. Test the listing and direct detail route from the GitHub Pages project subdirectory.

## Deployment and limitations

Use the root of `main` as the GitHub Pages publishing source after approval. All application resources use relative paths. See the [deployment guide](docs/DEPLOYMENT_GUIDE.md), [manual actions](docs/MANUAL_ACTIONS.md) and [project status](docs/PROJECT_STATUS.md).

The public résumé is available in Brazilian Portuguese. The English selector translates the website. NexusCloud describes a proposed Salesforce implementation and its demo links stay hidden until verified URLs are configured.
