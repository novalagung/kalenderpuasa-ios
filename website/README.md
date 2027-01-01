# kalenderpuasa.novalagung.com

Static promotion site for Kalender Puasa: the 2027 fasting calendar, download links and the privacy policy, in Indonesian (`/`) and English (`/en/`). It has no build step and no dependencies; `public/` is deployed as is to Cloudflare Workers static assets.

## Preview

```sh
cd website
npx wrangler dev
```

## Deploy

```sh
cd website
npx wrangler login     # once
npx wrangler deploy
```

`wrangler.jsonc` attaches the custom domain `kalenderpuasa.novalagung.com`; Cloudflare creates its DNS record on the first deploy.

## Yearly update

The calendar comes from the app's data file. After adding the new year to the app:

```sh
python3 -I website/scripts/build-calendar-data.py "Kalender Puasa/Data/calendar/2028.json"
```

Then point `index.html` and `en/index.html` at the new `calendar-<year>.js`, and update the year in their titles, headings, the key-dates table and `sitemap.xml`.
