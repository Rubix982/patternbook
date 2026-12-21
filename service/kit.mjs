#!/usr/bin/env node
// service/kit.mjs: a matching profile picture and banner drawn from a person's public GitHub data (C-060).
//
//   node service/kit.mjs <github-user> --out <dir> [--crafts aari,parchin-kari,kantha] [--palette <name>] [--repos 50]
//
// Reads, through the GitHub CLI (`gh`, logged in), only what anyone can see on the person's profile: the main language
// of each of their own public repositories (not forks), and their contributions over the past year, by month. Then for
// each craft:
//   profile.webp  1080 x 1080   agate: one band per language, area by how many repositories use it (top eight, rest "other")
//   banner.webp   1500 x 500    flowfield: one vortex per month, strength by contributions
//   preview.webp  1500 x 900    the two in place, as a profile page shows them
// and data.json with what was read, so the kit can be made again or checked.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Renderer } from './renderer.mjs';
import { generate, PALETTE_NAMES, seedOf } from '../engine/core/generators.js';

const gh = (...args) => JSON.parse(execFileSync('gh', ['api', ...args], { encoding: 'utf8', maxBuffer: 64 << 20 }));
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function readGitHub(user, maxRepos = 50) {
  if (!/^[A-Za-z0-9-]{1,39}$/.test(user)) throw new Error(`"${user}" is not a GitHub username.`);
  // languages by how many of their own repositories each is the main language of. Bytes of code were tried first and
  // misread people: one repository of decompiled or vendored code outweighs everything they wrote (C-060's pilot).
  const repos = gh(`users/${user}/repos?type=owner&per_page=100&sort=pushed`).filter((r) => !r.fork && !r.private).slice(0, maxRepos);
  const bytes = {};
  for (const r of repos) if (r.language) bytes[r.language] = (bytes[r.language] || 0) + 1;
  const q = 'query($login:String!){ user(login:$login){ contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }';
  const cal = gh('graphql', '-f', `query=${q}`, '-F', `login=${user}`).data.user.contributionsCollection.contributionCalendar;
  const byMonth = new Map();
  for (const w of cal.weeks) for (const d of w.contributionDays) { const k = d.date.slice(0, 7); byMonth.set(k, (byMonth.get(k) || 0) + d.contributionCount); }
  const months = [...byMonth.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-12).map(([k, n]) => ({ month: k, contributions: n }));
  return { user, read: new Date().toISOString().slice(0, 10), repos: repos.length, languages: bytes, months, total: cal.totalContributions };
}

export function partsOf(data) {
  const langs = Object.entries(data.languages).sort((a, b) => b[1] - a[1]);
  const top = langs.slice(0, 8).map(([label, weight]) => ({ label, weight }));
  const rest = langs.slice(8).reduce((a, [, n]) => a + n, 0);
  if (rest > 0) top.push({ label: 'other', weight: rest });
  if (!top.length) top.push({ label: 'no code yet', weight: 1 });
  // a month with no contributions still gets a weak vortex, so the year keeps its twelve
  const months = data.months.map((m) => ({ label: `${MONTHS[Number(m.month.slice(5)) - 1]} ${m.month.slice(0, 4)}`, weight: m.contributions + 1 }));
  return { profile: top, banner: months };
}

// the kit as a profile page shows it: the banner across the top, the picture in a circle overlapping its lower edge
function previewSvg(banner, profile, user, ground) {
  const W = 1500, H = 900, r = 170, cx = 90 + r, cy = 500;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    `<rect width="${W}" height="${H}" fill="#fbfaf7"/><image href="${banner}" x="0" y="0" width="1500" height="500"/>` +
    `<clipPath id="c"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r + 9}" fill="#fbfaf7"/>` +
    `<image href="${profile}" x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" clip-path="url(#c)"/>` +
    `<text x="${cx + r + 40}" y="590" font-family="Georgia, serif" font-size="54" fill="#2b2a28">@${user}</text>` +
    `<rect x="${cx + r + 40}" y="625" width="420" height="14" rx="7" fill="${ground}"/><rect x="${cx + r + 40}" y="655" width="300" height="14" rx="7" fill="${ground}"/></svg>`;
}

export async function makeKit(data, { out, crafts = ['aari', 'parchin-kari', 'kantha'], palette } = {}, renderer = new Renderer()) {
  const parts = partsOf(data), pal = palette || PALETTE_NAMES[seedOf(data.user) % PALETTE_NAMES.length], made = [];
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'data.json'), JSON.stringify({ ...data, palette: pal, parts }, null, 1) + '\n');
  const profileSvg = generate('agate', parts.profile, { palette: pal, seed: `${data.user}:profile`, frame: 'none' }).svg;
  const bannerSvg = generate('flowfield', parts.banner, { palette: pal, seed: `${data.user}:banner` }).svg;
  for (const craft of crafts) {
    const dir = join(out, craft);
    mkdirSync(dir, { recursive: true });
    const p0 = await renderer.load({ svg: profileSvg }, [1080, 1080]), b0 = await renderer.load({ svg: bannerSvg }, [1500, 500]);
    const p = (await renderer.treat(p0, craft, {}, 1080)).handle, b = (await renderer.treat(b0, craft, {}, 1500)).handle;
    const pw = await renderer.encode(p, 'webp', 0.9), bw = await renderer.encode(b, 'webp', 0.9);
    writeFileSync(join(dir, 'profile.webp'), pw);
    writeFileSync(join(dir, 'banner.webp'), bw);
    const prev = await renderer.load({ svg: previewSvg(`data:image/webp;base64,${bw.toString('base64')}`, `data:image/webp;base64,${pw.toString('base64')}`, data.user, '#e7e3da') }, [1500, 900]);
    writeFileSync(join(dir, 'preview.webp'), await renderer.encode(prev, 'webp', 0.88));
    await renderer.call('drop', [p0, b0, p, b]);
    made.push({ craft, preview: prev });
  }
  const sheet = await renderer.sheet(made.map((m) => m.preview), made.map((m) => m.craft), made.length, 500);
  writeFileSync(join(out, 'sheet.png'), Buffer.from(sheet, 'base64'));
  await renderer.call('drop', made.map((m) => m.preview));
  return { out: resolve(out), palette: pal, crafts: made.map((m) => m.craft), languages: parts.profile.length, months: parts.banner.length };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null), user = args.find((a) => !a.startsWith('--') && ![opt('--out'), opt('--crafts'), opt('--palette'), opt('--repos')].includes(a));
  if (!user || !opt('--out')) { console.error('usage: node service/kit.mjs <github-user> --out <dir> [--crafts aari,parchin-kari,kantha] [--palette <name>] [--repos 50]'); process.exit(2); }
  const renderer = new Renderer();
  try {
    const data = readGitHub(user, Number(opt('--repos') || 50));
    console.log(JSON.stringify(await makeKit(data, { out: opt('--out'), crafts: opt('--crafts') ? opt('--crafts').split(',') : undefined, palette: opt('--palette') || undefined }, renderer)));
  } finally { await renderer.close(); }
}
