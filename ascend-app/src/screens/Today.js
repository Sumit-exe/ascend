import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useApp } from '../store';
import { Card, H, T, Cap, Head, Tags, Progress, StepBtn, QuestRow } from '../ui';
import { F, HERO, HERO_INK, SP, R, mix } from '../theme';
import {
  STATS, DIFF, SPLIT, GROUPS, WE, WATER_XP, QUESTS, keyOf, dateOf, addDays, levelOf, xpForLevel, titleOf, statVal,
  totals, streak, dayXP, questsFor, glassesGoal, emptyDay, solved, bestRun, fmtT, rText, allEx,
} from '../core';

export default function Today({ goPlan }) {
  const { S, editDay, toast, c } = useApp();
  const [view, setView] = useState(new Date());
  const [runT, setRunT] = useState('');

  const T0 = totals(S.days), L = levelOf(T0.total), lo = xpForLevel(L), hi = xpForLevel(L + 1);
  const tk = keyOf(new Date()), todayQs = questsFor(new Date(), S.settings.custom), td = S.days[tk] || emptyDay(S.settings);
  const k = keyOf(view), d = S.days[k] || emptyDay(S.settings), qs = questsFor(view, S.settings.custom), wd = view.getDay();
  const diff = Math.round((dateOf(tk) - dateOf(k)) / 864e5);
  const maxStat = Math.max(...STATS.map((s) => statVal(T0.by[s.k])), 30);

  const toggle = (q) => {
    const on = !!d.done[q.id];
    editDay(k, (x) => { if (x.done[q.id]) { delete x.done[q.id]; if (q.id === 'run') delete x.run; } else x.done[q.id] = { r: { ...q.r } }; });
    if (!on) toast(rText(q.r));
  };
  const dsa = (f, n) => { editDay(k, (x) => { x.dsa[f.k] = Math.max(0, (x.dsa[f.k] || 0) + n); }); if (n > 0) toast(`${f.name} solved · ${rText(f.r)}`); };
  const water = (n) => {
    editDay(k, (x) => { x.wg = x.wg || glassesGoal(S.settings); x.water = Math.max(0, x.water + n); });
    const wg = d.wg || glassesGoal(S.settings);
    if (n > 0 && d.water + 1 === wg) toast(`Hydrated · +${WATER_XP} VIT`);
  };
  const logRun = () => {
    const m = runT.trim().match(/^(\d{1,3})[:.](\d{1,2})$/) || runT.trim().match(/^(\d{1,3})$/);
    if (!m) { toast('Enter a time like 28:30'); return; }
    const secs = (+m[1]) * 60 + (+(m[2] || 0));
    if (secs < 600 || secs > 7200) { toast('That time looks off for a 5K'); return; }
    const q = QUESTS.find((x) => x.id === 'run'), prev = bestRun(S.days);
    editDay(k, (x) => { x.run = secs; x.done.run = { r: { ...q.r } }; });
    setRunT('');
    toast(prev && secs < prev ? `New best 5K · ${fmtT(secs)}` : `5K logged · ${rText(q.r)}`);
  };

  const strQ = qs.find((q) => q.route === 'str'), runQ = qs.find((q) => q.route === 'run'), intQ = qs.find((q) => q.id === 'dsa');
  const goal = S.settings.dsaGoal || 2, n = solved(d), dsaXP = dayXP({ dsa: d.dsa }).by;
  const wg = d.wg || glassesGoal(S.settings);
  const groups = { morning: [], day: [], night: [] };
  qs.filter((q) => !q.route).forEach((q) => groups[q.g].push(q));
  const dayTitle = diff === 0 ? 'Today' : diff === 1 ? 'Yesterday' : view.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' });

  return (
    <View style={{ gap: SP.lg }}>
      {/* Status */}
      <View style={[st.hero]}>
        <Svg width={200} height={200} viewBox="0 0 32 32" style={st.rune}><Path d="M16 3 29 28H3Z" fill="none" stroke="#fff" strokeWidth={2} /></Svg>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: SP.xl }}>
          <View><T size={12} weight="semi" color={HERO_INK} style={{ opacity: 0.6 }}>Level</T><H size={72} color={HERO_INK} style={{ lineHeight: 70 }}>{L}</H></View>
          <View style={{ paddingBottom: 6, flex: 1 }}><T size={12} weight="semi" color={HERO_INK} style={{ opacity: 0.6 }}>Title</T><H size={26} color={c.acc} style={{ fontFamily: F.dispSemi }}>{titleOf(L)}</H></View>
        </View>
        <View>
          <View style={st.xpbar}><View style={{ width: `${((T0.total - lo) / (hi - lo)) * 100}%`, height: '100%', backgroundColor: c.acc, borderRadius: 99 }} /></View>
          <T size={13} color={HERO_INK} style={{ opacity: 0.7, marginTop: SP.sm }}>{T0.total - lo} / {hi - lo} XP to level {L + 1} · {T0.total} XP total</T>
        </View>
        <View style={{ flexDirection: 'row', gap: SP.sm }}>
          {[[streak(S.days, S.settings), 'day streak'], [dayXP(S.days[tk]).total, 'XP today'], [`${todayQs.filter((q) => td.done[q.id]).length}/${todayQs.length}`, 'quests']].map(([v, l]) => (
            <View key={l} style={st.meta}><H size={22} color={HERO_INK}>{v}</H><T size={13} color={HERO_INK} style={{ opacity: 0.9 }}>{l}</T></View>
          ))}
        </View>
      </View>

      <Card>
        <Head title="Stats" right="Quests raise your stats" style={{ marginBottom: SP.lg }} />
        <View style={{ gap: SP.md }}>
          {STATS.map((s) => (
            <View key={s.k}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: SP.md }}>
                <H size={14} color={c[s.k]} style={{ width: 36 }}>{s.n}</H>
                <View style={{ flex: 1 }}><Progress value={statVal(T0.by[s.k]) / maxStat} color={c[s.k]} /></View>
                <H size={15} style={{ width: 32, textAlign: 'right' }}>{statVal(T0.by[s.k])}</H>
              </View>
              <Cap style={{ marginLeft: 48 }}>{s.name} · {s.note}</Cap>
            </View>
          ))}
        </View>
      </Card>

      {/* Day switch */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: SP.sm, marginTop: SP.sm }}>
        <H size={24} style={{ flex: 1 }}>{dayTitle}</H>
        {[['‹', -1, diff >= 6, 'Previous day'], ['›', 1, diff <= 0, 'Next day']].map(([g, n2, dis, lab]) => (
          <Pressable key={g} accessibilityLabel={lab} disabled={dis} onPress={() => setView(addDays(view, n2))}
            style={[st.ib, { backgroundColor: c.panel, borderColor: c.line, opacity: dis ? 0.35 : 1 }]}>
            <H size={22}>{g}</H>
          </Pressable>
        ))}
      </View>

      {/* Routes */}
      {SPLIT[wd] ? (
        <Route color={c.str} label="Strength route" title={strQ.t}
          action={<Cta color={c.str} on={!!d.done.gym} onPress={() => toggle(strQ)} text={(d.done.gym ? 'Done · ' : 'Mark done · ') + rText(strQ.r)} />}>
          {(() => { const ex = allEx(SPLIT[wd]).filter((e) => !/5K/.test(e[0])); return (
            <View style={{ gap: 6 }}>
              {ex.slice(0, 4).map((e) => <View key={e[0]} style={st.li}><T size={14} weight="semi" style={{ flex: 1 }}>{e[0]}</T><Cap>{e[1]}</Cap></View>)}
              {ex.length > 4 && <Pressable onPress={goPlan}><T size={14} weight="semi" color={c.str}>+{ex.length - 4} more in Plan</T></Pressable>}
            </View>); })()}
        </Route>
      ) : (
        <Route color={c.mut} label="Rest day" title="No gym today">
          <Cap style={{ fontSize: 14 }}>Let your muscles recover. You lift on Tue, Thu, Sat and Sun, so put your 7:30 slot into DSA today.</Cap>
        </Route>
      )}
      {runQ && (
        <Route color={c.vit} label="Endurance route" title={runQ.t}
          action={d.done.run
            ? <Cta color={c.vit} on onPress={() => toggle(runQ)} text={`Logged ${d.run ? fmtT(d.run) : ''} · ${rText(runQ.r)}`} />
            : (
              <View style={{ flexDirection: 'row', gap: SP.sm }}>
                <TextInput value={runT} onChangeText={setRunT} placeholder="Time, e.g. 28:30" placeholderTextColor={c.mut} keyboardType="numbers-and-punctuation"
                  returnKeyType="done" onSubmitEditing={logRun} accessibilityLabel="5K time"
                  style={[st.input, { flex: 1, backgroundColor: c.panel2, borderColor: c.line, color: c.ink }]} />
                <Cta color={c.vit} onPress={logRun} text="Log" style={{ paddingHorizontal: SP.xl, marginTop: 0 }} />
              </View>
            )}>
          <Cap style={{ fontSize: 14 }}>{runQ.d}. {bestRun(S.days) ? `Best so far: ${fmtT(bestRun(S.days))}.` : 'Log your first time to set a baseline.'}</Cap>
        </Route>
      )}
      <Route color={c.int} label="Intelligence route" title={intQ.t}
        action={<Cta color={c.int} on={!!d.done.dsa} onPress={() => toggle(intQ)} text={(d.done.dsa ? 'Done · ' : 'Mark done · ') + rText(intQ.r)} />}>
        <Cap style={{ fontSize: 14 }}>{intQ.d} Use your 7:30 slot for this on non-gym days. Doing both routes earns both.</Cap>
      </Route>

      {/* DSA widget */}
      <Card>
        <Head title="Problems solved" right={n ? <Tags r={Object.fromEntries(Object.entries(dsaXP).filter(([, v]) => v))} /> : <H size={13} color={c.mut}>INT + DIS each</H>} />
        <View style={st.wnum}><H size={30}>{n}</H><Cap>of {goal} daily goal{n >= goal ? ' · goal met' : ''}</Cap></View>
        <Progress value={n / goal} color={c.int} />
        <View style={{ marginTop: SP.sm }}>
          {DIFF.map((f) => (
            <View key={f.k} style={[st.row, { borderTopColor: c.line }]}>
              <View style={{ flex: 1 }}><T weight="bold" color={c[f.c]}>{f.name}</T><Cap style={{ fontSize: 12 }}>{rText(f.r)} each</Cap></View>
              <StepBtn label="−" onPress={() => dsa(f, -1)} disabled={!(d.dsa?.[f.k])} />
              <H size={22} style={{ width: 40, textAlign: 'center' }}>{d.dsa?.[f.k] || 0}</H>
              <StepBtn label="+" filled color={c[f.c]} onPress={() => dsa(f, 1)} />
            </View>
          ))}
        </View>
      </Card>

      {/* Water widget */}
      <Card>
        <Head title="Hydration" right={<H size={13} color={c.vit}>{d.water >= wg ? `Done · +${WATER_XP} VIT` : `+${WATER_XP} VIT at goal`}</H>} />
        <View style={st.wnum}><H size={30}>{+((d.water * S.settings.glass) / 1000).toFixed(2)} L</H><Cap>of {+((wg * S.settings.glass) / 1000).toFixed(2)} L · {S.settings.glass} ml glasses</Cap></View>
        <Progress value={d.water / wg} color={c.int} />
        <View style={[st.row, { borderTopColor: c.line, marginTop: SP.sm }]}>
          <View style={{ flex: 1 }}><T weight="bold" color={c.int}>Glasses</T><Cap style={{ fontSize: 12 }}>{d.water >= wg ? `Goal reached · ${d.water} of ${wg}` : `${wg - d.water} more to reach ${wg}`}</Cap></View>
          <StepBtn label="−" onPress={() => water(-1)} disabled={d.water <= 0} />
          <H size={22} style={{ width: 40, textAlign: 'center' }}>{d.water}</H>
          <StepBtn label="+" filled color={c.int} onPress={() => water(1)} />
        </View>
      </Card>

      {/* Quest groups */}
      {Object.entries(groups).filter(([, a]) => a.length).map(([g, a]) => (
        <Card key={g} style={{ padding: SP.md }}>
          <Head title={g === 'day' && WE.includes(wd) ? 'Weekend' : GROUPS[g]} right={`${a.filter((q) => d.done[q.id]).length}/${a.length} done`} style={{ paddingHorizontal: SP.xs, paddingTop: SP.xs, marginBottom: SP.md }} />
          <View style={{ gap: SP.sm }}>{a.map((q) => <QuestRow key={q.id} q={q} on={!!d.done[q.id]} onPress={() => toggle(q)} />)}</View>
        </Card>
      ))}
    </View>
  );
}

function Route({ color, label, title, children, action }) {
  const { c } = useApp();
  return (
    <View style={[st.route, { borderColor: mix(color, c.line, 0.45), backgroundColor: mix(color, c.panel, 0.08) }]}>
      <T size={13} weight="bold" color={color}>{label}</T>
      <H size={22}>{title}</H>
      {children}
      {action}
    </View>
  );
}

function Cta({ color, on, onPress, text, style }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => [st.cta, { backgroundColor: on ? 'transparent' : color, borderColor: color, opacity: pressed ? 0.85 : 1 }, style]}>
      <H size={16} color={on ? color : '#fff'} style={{ textAlign: 'center' }}>{text}</H>
    </Pressable>
  );
}

const st = StyleSheet.create({
  hero: { backgroundColor: HERO, borderRadius: R, padding: SP.xl, gap: SP.lg + 2, overflow: 'hidden' },
  rune: { position: 'absolute', right: -40, top: -40, opacity: 0.07 },
  xpbar: { height: 10, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden' },
  meta: { flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: SP.md },
  ib: { width: 44, height: 44, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  route: { borderRadius: R, borderWidth: 1, padding: SP.xl, gap: SP.md },
  li: { flexDirection: 'row', gap: SP.md, alignItems: 'center' },
  cta: { minHeight: 48, borderRadius: 14, borderWidth: 2, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SP.lg, marginTop: SP.xs },
  input: { height: 48, borderRadius: 12, borderWidth: 1, paddingHorizontal: SP.md, fontSize: 16, fontFamily: F.body },
  wnum: { flexDirection: 'row', alignItems: 'baseline', gap: SP.sm, marginTop: SP.md, marginBottom: SP.sm + 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: SP.sm, paddingVertical: SP.sm + 2, borderTopWidth: 1 },
});
