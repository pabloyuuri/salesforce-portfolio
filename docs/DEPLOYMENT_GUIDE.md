# GitHub Pages deployment

The existing remote is `https://github.com/pabloyuuri/salesforce-portfolio.git`. The expected project URL is `https://pabloyuuri.github.io/salesforce-portfolio/`.

1. Review the public résumé, professional information and project links.
2. After explicit approval, commit and push the reviewed changes to `main`.
3. Open the repository's **Settings**, then **Pages**. Choose **Deploy from a branch**, select `main` and `/(root)`, and save.
4. Wait for GitHub's Pages deployment run to complete. Open the homepage and `projects/nexuscloud/index.html` in a fresh browser context.
5. Add a canonical URL and `og:url` to each page once the production URL is confirmed. Use the public absolute PNG URL in each `og:image` so social crawlers can retrieve the image reliably.
6. Check the English selector, theme persistence, résumé and project navigation on the deployed site.

The `.nojekyll` marker allows direct static publishing. See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
