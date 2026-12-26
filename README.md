# Odds SMP website

- `site.html` is the website. Changes to it show up on their own within about 5 minutes. Twitch links go under `id="twitch"`.
- `index.html` goes on the server once, in `plugins/MoneySMP/web`. It loads `site.html` from here.
- `seasons.json` holds the past seasons, newest first. Each one is a copy of the server's `/api/stats` from the end of that season, plus a `"name"` like `"Season 1"`. Save it before the season is reset.
