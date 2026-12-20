# IndexNow

IndexNow tells Bing (and the engines that share its feed) that a URL is new or changed, so they fetch it without waiting for a crawl.

- Key: `0bcb24ef45ec20bdc3e7cbd1e5c65a3c`
- Key file: `public/0bcb24ef45ec20bdc3e7cbd1e5c65a3c.txt`, served at https://flav.app/0bcb24ef45ec20bdc3e7cbd1e5c65a3c.txt. It holds the key and nothing else. The key is public by design: it only proves that whoever submits URLs for flav.app also controls the site.
- flav.app was added to Bing Webmaster Tools on 2026-12-19 under tiger@tigtech-llc.com, imported from Google Search Console with the sitemap.

## Submit URLs

After a deploy that adds or changes pages:

```sh
curl -s -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d '{"host":"flav.app","key":"0bcb24ef45ec20bdc3e7cbd1e5c65a3c","keyLocation":"https://flav.app/0bcb24ef45ec20bdc3e7cbd1e5c65a3c.txt","urlList":["https://flav.app/guides/NEW-SLUG"]}'
```

A 200 or 202 means the list was accepted. A 403 means the key file is not reachable at the keyLocation.

Nothing submits by itself yet. The weekly guides batch is the natural place to add the call.
