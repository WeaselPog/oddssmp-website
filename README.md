# Odds SMP website

- `site.html` is the website. Changes to it show up on oddssmp.com within seconds, and on the server's own address within a few minutes; raise the number in `<meta name="version">` with every change. Twitch links go under `id="twitch"`, and events for the countdown go under `id="events"`.
- `index.html` goes on the server once, in `plugins/MoneySMP/web`. It loads `site.html` from here.
- `seasons.json` holds the past seasons, newest first. Each one is a copy of the server's `/api/stats` from the end of that season, plus a `"name"` like `"Season 1"`. Save it before the season is reset.
