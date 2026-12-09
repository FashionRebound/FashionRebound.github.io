# Fashion Rebound

Marketing site for Fashion Rebound, a pre-loved clothing shop at Shop 17e, Bishopdale Court, Bishopdale, Christchurch. The page promotes the shop and sends people to the [Facebook page](https://www.facebook.com/people/Fashion-Rebound/61552970070860/) and [X profile](https://x.com/FashionRebound).

It is a static site: HTML, CSS and a small menu script. There is no build step.

## Preview

From this folder:

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

Any other static file server works the same way. Open `index.html` directly only for a quick look; the map and fonts behave more reliably over HTTP.

## Deploy

Upload the repository root, or connect the repo, to any static host. Leave the build command empty and publish this directory.

- **Netlify:** new site from Git, build command blank, publish directory `.`
- **Cloudflare Pages:** framework preset “None”, build command blank, output directory `.`
- **Any web host:** copy these files into the site’s web root (SFTP, GitHub Pages, or similar)

The Facebook page lists the domain **fashionrebound.nz**. Canonical, Open Graph, sitemap and structured data URLs already use `https://fashionrebound.nz/`. Point that domain at the host after deploy.

If the first public URL is different, update these before sharing the link:

- `rel="canonical"` and the `og:url` tag in `index.html`
- `og:image` and `twitter:image` (they must be absolute URLs on the live host)
- the `url` and `image` fields in the JSON-LD block
- `sitemap.xml` and the sitemap line in `robots.txt`

Opening hours are not published on this site. The page tells visitors to check the Facebook page for this week’s hours and sales.

## What’s included

- Hero with the shop banner, logo, tagline and visit / Facebook calls to action
- What we stock: designer labels, the $5 rack, women’s wear, men’s wear, bundle deals
- Sales and loyalty: end-of-season sales, flash 50% off, loyalty cards, links to Facebook and X
- Why pre-loved
- Find us: address, tap-to-call phone, embedded Google Map
- Footer with the same social links
- SEO title, description, Open Graph, Twitter card, favicon, web manifest and ClothingStore structured data

Copy stays with the verified shop facts. It does not add reviews, prices beyond the $5 rack, opening hours or staff names.

## Brand

Colours are taken from the logo and the shop banner: black stage and spotlight cream from the logo, oak and charcoal from the timber counter and floor. Cormorant Garamond and Outfit are self-hosted under the SIL Open Font License (see `fonts/`).
