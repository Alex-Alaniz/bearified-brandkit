# Fonts

The canonical Bearified system uses three Google Fonts. They are loaded
from the Google Fonts CDN in every HTML file in this design system, so
no font files are vendored here.

| Family         | Weights        | Role                                |
| -------------- | -------------- | ----------------------------------- |
| IBM Plex Sans  | 400, 500, 600, 700 | UI body, paragraphs, labels      |
| IBM Plex Mono  | 400, 500       | Mono labels, status, timestamps     |
| Bebas Neue     | 400            | Display headlines, big numerics     |

Embed snippet (already included in every preview / kit page):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
/>
```

**No substitutions were made** — all three families are pulled directly
from Google Fonts at the same weights used in
`bearified-interface/app/layout.tsx`. If you need offline/self-hosted
copies for production, download from
[fonts.google.com](https://fonts.google.com/) and replace the `<link>` tag
with `@font-face` declarations pointing into this folder.
