# Changelog

## Unreleased

### Added

- `/llms.txt` and `/llms-full.txt`, generated from `src/profile.ts` and the journal collection.
- JSON-LD (`Person`, `WebSite`, `ProfilePage`, `BlogPosting`), canonical URLs, Open Graph and `rel="me"` tags in the layout.
- `sitemap-index.xml` via `@astrojs/sitemap`, and a `robots.txt` pointing at it.

### Fixed

- The nmrs link on the work page pointed at a repository that does not exist.
