// Pure data + logic, shared with the web version of Ascend. No React here.

export const STATS = [
  { k: 'str', n: 'STR', name: 'Strength', note: 'Gym, abs, running' },
  { k: 'int', n: 'INT', name: 'Intelligence', note: 'DSA, contests, Resume Forge' },
  { k: 'vit', n: 'VIT', name: 'Vitality', note: 'Water, sleep, food, 5K' },
  { k: 'lks', n: 'LKS', name: 'Looks', note: 'Skincare, grooming, abs' },
  { k: 'dis', n: 'DIS', name: 'Discipline', note: 'Problems solved, phone curfew, waking on time' },
];
export const SN = Object.fromEntries(STATS.map((s) => [s.k, s.n]));
export const WK = [1, 2, 3, 4, 5];
export const WE = [0, 6];

export const DIFF = [
  { k: 'e', name: 'Easy', c: 'easy', r: { int: 5, dis: 2 } },
  { k: 'm', name: 'Medium', c: 'med', r: { int: 10, dis: 4 } },
  { k: 'h', name: 'Hard', c: 'hard', r: { int: 20, dis: 8 } },
];

export const SPLIT = {
  2: { name: 'Chest + triceps', short: 'Chest', focus: 'Upper chest first for an aesthetic chest, then triceps, abs and a 1 km finisher.', blocks: [
    ['Chest', 'str', [['Incline barbell press', '4 × 6–8'], ['Flat dumbbell press', '3 × 8–10'], ['Cable fly, low to high', '3 × 12–15']]],
    ['Triceps', 'str', [['Weighted dips', '3 × 8–12'], ['Overhead rope extension', '3 × 12']]],
    ['Abs', 'lks', [['Cable crunch', '3 × 12–15'], ['Hanging leg raise', '3 × 10–12']]],
    ['Run', 'vit', [['1 km treadmill run', 'Steady pace']]]] },
  4: { name: 'Back + biceps', short: 'Back', focus: 'Width for the V-taper, then biceps, abs and a 1 km finisher.', blocks: [
    ['Back', 'str', [['Pull-ups, weighted once 10 is easy', '4 × 6–10'], ['Barbell row', '3 × 8'], ['Single-arm dumbbell row', '3 × 10 each'], ['Face pulls', '3 × 15']]],
    ['Biceps', 'str', [['Barbell curl', '3 × 8–10'], ['Incline dumbbell curl', '3 × 12']]],
    ['Abs', 'lks', [['Ab wheel rollout', '3 × 8–12'], ['Plank', '3 × 45–60 s']]],
    ['Run', 'vit', [['1 km treadmill run', 'Steady pace']]]] },
  6: { name: 'Legs + arms', short: 'Legs', focus: 'Jump power and strength for athletic legs, extra arm volume, then a full stretch.', blocks: [
    ['Power', 'vit', [['Box jumps', '4 × 5']]],
    ['Legs', 'str', [['Back squat', '4 × 5–8'], ['Romanian deadlift', '3 × 8'], ['Bulgarian split squat', '3 × 8 each'], ['Lying leg curl', '3 × 12'], ['Standing calf raise', '4 × 15']]],
    ['Arms', 'str', [['Hammer curl + triceps pushdown superset', '3 × 12'], ['Cable curl + overhead extension superset', '3 × 12']]],
    ['Stretching', 'vit', [['Hip flexors, hamstrings, quads, glutes', '10 min']]]] },
  0: { name: 'Shoulders + cardio + 5K', short: 'Delts', focus: 'Capped shoulders, then your weekly endurance test.', blocks: [
    ['Shoulders', 'str', [['Overhead press', '4 × 6–8'], ['Lateral raise', '4 × 12–15'], ['Rear-delt fly', '3 × 15'], ['Dumbbell shrug', '3 × 12']]],
    ['Cardio', 'vit', [['Cycling or rowing warm-up', '10 min']]],
    ['Run', 'vit', [['5K treadmill run', 'Log your time']]]] },
};

export const QUESTS = [
  { id: 'gym', route: 'str', r: { str: 40 }, days: [2, 4, 6, 0] },
  { id: 'run', route: 'run', r: { vit: 25, str: 10 }, days: [0], t: '5K run', d: 'Treadmill, after shoulders and cardio' },
  { id: 'dsa', route: 'int', r: { int: 30 }, t: 'DSA deep session', d: '1 hour on a laptop. Log each problem in the counter below.' },
  { id: 'wake', g: 'morning', r: { dis: 10 }, t: 'Up by 7:15, no snooze', d: 'Phone stays away for the first 15 min' },
  { id: 'skinAM', g: 'morning', r: { lks: 10 }, t: 'Morning skincare', d: 'Cleanser, moisturiser, sunscreen' },
  { id: 'contest', g: 'day', r: { int: 40, dis: 15 }, days: WE, t: 'LeetCode contest', d: 'Weekly: Sun 8:00 AM · Biweekly: alternate Sat 8:00 PM' },
  { id: 'saas', g: 'day', r: { int: 30, dis: 15 }, days: WE, t: 'Resume Forge: 1 hr build', d: 'Ship one feature, fix or improvement on your SaaS' },
  { id: 'protein', g: 'day', r: { vit: 10 }, t: 'Protein target', d: 'About 1.6 g per kg of bodyweight' },
  { id: 'steps', g: 'day', r: { vit: 10 }, t: '7,000 steps', d: 'Stations and stairs count' },
  { id: 'code', g: 'night', r: { int: 10 }, days: WK, t: 'Re-solve one old problem', d: '20 min, from memory, no hints' },
  { id: 'skinPM', g: 'night', r: { lks: 10 }, t: 'Night skincare', d: 'Cleanser and moisturiser' },
  { id: 'groom', g: 'night', r: { lks: 10 }, days: [0], t: 'Weekly grooming', d: 'Hair, beard, nails' },
  { id: 'nophone', g: 'night', r: { dis: 25 }, t: 'No phone 1 hr before sleep', d: 'Phone charges outside the bedroom from 10:15' },
  { id: 'sleep', g: 'night', r: { vit: 15 }, t: 'In bed by 11:15 pm', d: 'Gets you 8 hours before 7:15' },
];

export const WATER_XP = 20;
export const GROUPS = { morning: 'Morning', day: 'Commute & office', night: 'Night' };
const TITLES = [[1, 'Initiate'], [3, 'Apprentice'], [6, 'Adept'], [10, 'Veteran'], [15, 'Elite'], [22, 'Master'], [30, 'Legend']];
export const DEF_SETTINGS = { waterGoal: 3, glass: 250, dsaGoal: 2, custom: [], ts: 0 };

export const pad = (n) => String(n).padStart(2, '0');
export const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dateOf = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => { const c = new Date(d); c.setDate(c.getDate() + n); return c; };
export const levelOf = (xp) => Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2);
export const xpForLevel = (L) => 50 * L * (L - 1);
export const titleOf = (L) => TITLES.filter((t) => L >= t[0]).pop()[1];
export const statVal = (xp) => 10 + Math.floor(xp / 10);
export const sumR = (r) => Object.values(r).reduce((a, b) => a + b, 0);
export const fmtT = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;
export const allEx = (g) => g.blocks.flatMap((b) => b[2]);
export const rText = (r) => Object.entries(r).map(([k, v]) => `+${v} ${SN[k]}`).join(' ');

export function questsFor(date, custom) {
  const wd = date.getDay();
  const base = QUESTS.filter((q) => !q.days || q.days.includes(wd)).map((q) => (q.id === 'gym'
    ? { ...q, t: `Gym: ${SPLIT[wd].name}`, d: `${allEx(SPLIT[wd]).length} exercises, full list in Plan` } : q));
  const cu = (custom || []).filter((c) => c.days === 'all' || (c.days === 'wk' ? WK : WE).includes(wd))
    .map((c) => ({ ...c, r: c.r || { [c.s]: c.x }, custom: true }));
  return base.concat(cu);
}
export const glassesGoal = (st) => Math.max(1, Math.round((st.waterGoal * 1000) / st.glass));
export const emptyDay = (st) => ({ done: {}, water: 0, wg: glassesGoal(st), dsa: { e: 0, m: 0, h: 0 }, ts: 0 });

export function dayXP(day) {
  const by = { str: 0, int: 0, vit: 0, lks: 0, dis: 0 };
  if (!day) return { by, total: 0 };
  for (const v of Object.values(day.done || {})) {
    const r = v.r || (v.s ? { [v.s]: v.x } : {});
    for (const s in r) if (by[s] != null) by[s] += r[s];
  }
  if (day.wg && day.water >= day.wg) by.vit += WATER_XP;
  for (const df of DIFF) { const n = day.dsa?.[df.k] || 0; for (const s in df.r) by[s] += n * df.r[s]; }
  return { by, total: Object.values(by).reduce((a, b) => a + b, 0) };
}
export const dayMax = (k, st) => questsFor(dateOf(k), st.custom).reduce((a, q) => a + sumR(q.r), 0) + WATER_XP + (st.dsaGoal || 2) * 14;
export const cleared = (days, k, st) => dayXP(days[k]).total >= 0.7 * dayMax(k, st);
export function totals(days) {
  const by = { str: 0, int: 0, vit: 0, lks: 0, dis: 0 };
  for (const d of Object.values(days)) { const x = dayXP(d).by; for (const s in by) by[s] += x[s]; }
  return { by, total: Object.values(by).reduce((a, b) => a + b, 0) };
}
export function streak(days, st) {
  let d = new Date(); let n = 0;
  if (!cleared(days, keyOf(d), st)) d = addDays(d, -1);
  while (cleared(days, keyOf(d), st)) { n++; d = addDays(d, -1); }
  return n;
}
export const solved = (d) => (d?.dsa?.e || 0) + (d?.dsa?.m || 0) + (d?.dsa?.h || 0);
export const bestRun = (days) => { const t = Object.values(days).map((d) => d.run).filter(Boolean); return t.length ? Math.min(...t) : 0; };
