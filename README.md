# Odds SMP website

- `site.html` is the website. Changes to it show up on oddssmp.com within seconds, and on the server's own address within a few minutes; raise the number in `<meta name="version">` with every change. Twitch links are set on the server with `/season twitch <player> <twitch name>` (OddsSeason 1.6.0 or newer), or go under `id="twitch"`, and events for the countdown go under `id="events"`. While the OddsSeason plugin (1.1.0 or newer) is on the server, the schedule, the countdown and the numbers on the Events page come from the plugin instead, as `"season"` in `/api/stats`, and what is under `id="events"` is ignored.
- `index.html` goes on the server once, in `plugins/MoneySMP/web`. It loads `site.html` from here.
- `seasons.json` holds the past seasons, newest first. Each one is a copy of the server's `/api/stats` from the end of that season, plus a `"name"` like `"Season 1"`. Save it before the season is reset.
