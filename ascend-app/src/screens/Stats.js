import { StyleSheet, View } from 'react-native';
import Svg, { Line, Polygon, Text as SvgText } from 'react-native-svg';
import { useApp } from '../store';
import { Card, H, Cap } from '../ui';
import { F, SP, mix } from '../theme';
import { STATS, DIFF, SPLIT, keyOf, dateOf, addDays, statVal, totals, dayXP, dayMax, bestRun, fmtT } from '../core';

export default function Stats() {
  const { S, c } = useApp();
  const T0 = totals(S.days), now = new Date();
  const last = (n) => Array.from({ length: n }, (_, i) => keyOf(addDays(now, i - n + 1)));
  const l7 = last(7), l14 = last(14);
  const cnt = (keys, id) => keys.filter((k) => S.days[k]?.done?.[id]).length;
  const mon = addDays(now, -((now.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => addDays(mon, i));
  const sum7 = (f) => l7.reduce((a, k) => a + (S.days[k]?.dsa?.[f] || 0), 0);
  const life = DIFF.map((f) => Object.values(S.days).reduce((a, d) => a + (d.dsa?.[f.k] || 0), 0));
  const runs = Object.entries(S.days).filter(([, d]) => d.run).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const best = bestRun(S.days);

  const kpis = [
    ['Workouts this week', `${week.filter((d) => S.days[keyOf(d)]?.done?.gym).length}/4`, 'Tue, Thu, Sat, Sun'],
    ['Problems, 7 days', sum7('e') + sum7('m') + sum7('h'), `${sum7('e')} E · ${sum7('m')} M · ${sum7('h')} H`],
    ['Problems, all time', life.reduce((a, b) => a + b, 0), `${life[0]} E · ${life[1]} M · ${life[2]} H`],
    ['Best 5K', best ? fmtT(best) : '–', runs.length ? `Last run ${fmtT(runs[runs.length - 1][1].run)}` : 'Log one on Sunday'],
    ['Average water', `${((l7.reduce((a, k) => a + (S.days[k]?.water || 0), 0) / 7) * S.settings.glass / 1000).toFixed(1)} L`, `Last 7 days · goal ${S.settings.waterGoal} L`],
    ['Phone-free nights', `${cnt(l7, 'nophone')}/7`, 'Last 7 days'],
  ];

  // radar
  const vals = STATS.map((s) => statVal(T0.by[s.k])), rmax = Math.max(...vals, 30), cx = 165, cy = 158, Rr = 104;
  const pt = (i, r) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const ring = (f) => STATS.map((_, i) => pt(i, Rr * f).join(',')).join(' ');

  const xpRows = l14.map((k) => dayXP(S.days[k]).by);
  const pRows = l14.map((k) => ({ e: S.days[k]?.dsa?.e || 0, m: S.days[k]?.dsa?.m || 0, h: S.days[k]?.dsa?.h || 0 }));
  const start = addDays(mon, -77);

  return (
    <View style={{ gap: SP.lg }}>
      <View style={st.kpis}>
        {kpis.map(([k, v, d]) => (
          <Card key={k} style={st.kpi}>
            <Cap style={{ fontFamily: F.bodySemi }}>{k}</Cap>
            <H size={28} style={{ marginTop: SP.xs }}>{v}</H>
            <Cap>{d}</Cap>
          </Card>
        ))}
      </View>

      <Card>
        <H>Stat balance</H>
        <Cap style={{ marginTop: SP.xs }}>The more even the shape, the more balanced your routine.</Cap>
        <Svg viewBox="0 0 330 316" style={{ width: '100%', maxWidth: 330, aspectRatio: 330 / 316, alignSelf: 'center', marginTop: SP.sm }}>
          {[0.25, 0.5, 0.75, 1].map((f) => <Polygon key={f} points={ring(f)} fill="none" stroke={c.line} />)}
          {STATS.map((_, i) => <Line key={i} x1={cx} y1={cy} x2={pt(i, Rr)[0]} y2={pt(i, Rr)[1]} stroke={c.line} />)}
          <Polygon points={vals.map((v, i) => pt(i, (Rr * v) / rmax).join(',')).join(' ')} fill={c.acc} fillOpacity={0.28} stroke={c.acc} strokeWidth={2.5} strokeLinejoin="round" />
          {STATS.map((s, i) => { const [x, y] = pt(i, Rr + 26); return <SvgText key={s.k} x={x} y={y + 4} textAnchor="middle" fontSize={12} fontFamily={F.disp} fill={c[s.k]}>{`${s.n} ${vals[i]}`}</SvgText>; })}
        </Svg>
      </Card>

      <Card>
        <H>XP by day</H>
        <Cap style={{ marginTop: SP.xs }}>Last 14 days, by stat.</Cap>
        <Stack rows={xpRows} keys={STATS.map((s) => s.k)} colorOf={(k) => c[k]} days={l14} />
        <Legend items={STATS.map((s) => [c[s.k], s.name])} />
      </Card>

      <Card>
        <H>Problems by day</H>
        <Cap style={{ marginTop: SP.xs }}>Last 14 days, by difficulty.</Cap>
        <Stack rows={pRows} keys={['e', 'm', 'h']} colorOf={(k) => c[DIFF.find((f) => f.k === k).c]} days={l14} />
        <Legend items={DIFF.map((f) => [c[f.c], f.name])} />
      </Card>

      <Card>
        <H>Consistency</H>
        <Cap style={{ marginTop: SP.xs }}>Last 12 weeks. A day counts toward your streak at 70% of its possible XP.</Cap>
        <View style={st.heat}>
          {Array.from({ length: 12 }, (_, w) => (
            <View key={w} style={{ flex: 1, gap: 4 }}>
              {Array.from({ length: 7 }, (_, dd) => {
                const day = addDays(start, w * 7 + dd), k = keyOf(day);
                if (day > now) return <View key={dd} style={{ aspectRatio: 1 }} />;
                const r = Math.min(1, dayXP(S.days[k]).total / dayMax(k, S.settings));
                return <View key={dd} style={{ aspectRatio: 1, borderRadius: 4, backgroundColor: r ? mix(c.acc, c.cell, 0.2 + r * 0.8) : c.cell }} />;
              })}
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: SP.sm }}><Cap style={{ fontSize: 12 }}>12 weeks ago</Cap><Cap style={{ fontSize: 12 }}>This week</Cap></View>
      </Card>

      <Card>
        <H>This week's training</H>
        <Cap style={{ marginTop: SP.xs }}>Solid = gym session logged.</Cap>
        <View style={{ flexDirection: 'row', gap: 6, marginTop: SP.lg }}>
          {week.map((d) => {
            const g = SPLIT[d.getDay()], ok = S.days[keyOf(d)]?.done?.gym;
            return (
              <View key={d.getDay()} style={[st.wk, { backgroundColor: ok ? c.str : g ? mix(c.str, c.panel, 0.16) : c.cell }]}>
                <H size={13} color={ok ? '#fff' : c.ink}>{d.toLocaleDateString(undefined, { weekday: 'short' })}</H>
                <Cap style={{ fontSize: 11, color: ok ? '#fff' : c.mut }} numberOfLines={1}>{g ? g.short : 'Rest'}</Cap>
              </View>
            );
          })}
        </View>
        <Legend items={STATS.map((s) => [c[s.k], `${s.name}: ${T0.by[s.k]} XP`])} />
      </Card>
    </View>
  );
}

function Stack({ rows, keys, colorOf, days }) {
  const { c } = useApp();
  const mx = Math.max(...rows.map((r) => keys.reduce((a, k) => a + r[k], 0)), 1);
  return (
    <View>
      <View style={[st.cols, { borderBottomColor: c.line }]}>
        {rows.map((r, i) => (
          <View key={i} style={{ flex: 1, height: '100%', justifyContent: 'flex-end' }}>
            <View style={{ borderTopLeftRadius: 4, borderTopRightRadius: 4, overflow: 'hidden', height: `${(keys.reduce((a, k) => a + r[k], 0) / mx) * 100}%` }}>
              {[...keys].reverse().map((k) => (r[k] ? <View key={k} style={{ flex: r[k], backgroundColor: colorOf(k) }} /> : null))}
            </View>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 4, marginTop: 6 }}>
        {days.map((k) => <Cap key={k} style={{ flex: 1, textAlign: 'center', fontSize: 11 }}>{dateOf(k).toLocaleDateString(undefined, { weekday: 'narrow' })}</Cap>)}
      </View>
    </View>
  );
}

function Legend({ items }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: SP.md, rowGap: 6, marginTop: SP.md }}>
      {items.map(([col, label]) => (
        <View key={label} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: col }} /><Cap>{label}</Cap>
        </View>
      ))}
    </View>
  );
}

const st = StyleSheet.create({
  kpis: { flexDirection: 'row', flexWrap: 'wrap', gap: SP.md },
  kpi: { flexBasis: '47%', flexGrow: 1, padding: SP.lg },
  cols: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 160, borderBottomWidth: 1, marginTop: SP.lg },
  heat: { flexDirection: 'row', gap: 4, marginTop: SP.lg },
  wk: { flex: 1, borderRadius: 12, paddingVertical: SP.sm + 2, alignItems: 'center' },
});
