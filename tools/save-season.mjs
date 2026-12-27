// Puts a finished season in seasons.json, for the Past seasons page. .github/workflows/save-season.yml runs this by itself.
import { readFileSync, writeFileSync } from "node:fs";

const FROM = (process.env.STATS_URLS || "http://bison.dathost.net:17580/api/stats https://oddssmp.com/api/stats").split(" ");
const FILE = process.env.SEASONS_FILE || "seasons.json";
const now = Math.floor((process.env.NOW ? +new Date(process.env.NOW) : Date.now()) / 1000);
const wait = ms => new Promise(r => setTimeout(r, ms));

function agree(d) {
  const h = d.season.history, last = h?.money.at(-1);
  return !last || h.teams.every((t, i) => {
    const color = d.players.find(p => p.team === t)?.teamColor, team = d.teams.find(x => x.color === color);
    return !team || Math.abs(team.money - last[i]) < 2;
  });
}

async function stats() {
  for (let n = 0; n < 6; n++) {
    for (const url of FROM) {
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
        const d = r.ok ? await r.json() : null;
        // the season is missing for up to a second now and then
        if (d && d.season && d.teams?.length && d.players?.length) return d;
      } catch {}
    }
    await wait(+(process.env.WAIT || 3000));
  }
  return null;
}

let d = await stats();
// The stats are up to 20 seconds older than the end of the season's money history. Once more, if they don't agree
if (d?.season.over && !agree(d)) {
  await wait(+(process.env.WAIT || 3000) * 10);
  d = await stats() || d;
}
if (!d) {
  console.log("The server is off, or has no season planned.");
  process.exit(0);
}
const s = d.season, all = JSON.parse(readFileSync(FILE, "utf8"));
if (!s.over) {
  console.log("The season isn't over yet.");
} else if (s.hidden) {
  console.log("The final standings are still a secret. Waiting for the podium.");
} else if (now < s.start + 3 * 86400 || now < (s.end || 0) - 6 * 3600) {
  console.log("It says it's over, but it's too early for that: a test.");
} else if (all.some(x => x.season && Math.abs(x.season.start - s.start) < 86400)) {
  console.log("This season is already saved.");
} else {
  const { start, end, events, breaks, history } = s, title = /season\s+(\d+)/i.exec(d.title || "");
  let name = `Season ${title ? title[1] : all.length + 1}`;
  if (all.some(x => x.name === name)) name = `Season ${all.length + 1}`;
  const players = d.players.map(p => ({ ...p, online: false }));
  all.unshift({ name, title: d.title, teams: d.teams, players, season: { start, end, over: true, events, breaks, history } });
  writeFileSync(FILE, "[\n" + all.map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
  console.log(`Saved ${name}.`);
}
