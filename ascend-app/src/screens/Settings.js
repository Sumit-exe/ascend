import { useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useApp } from '../store';
import { Card, H, T, Cap, Btn, Segment } from '../ui';
import { F, SP } from '../theme';
import { STATS, GROUPS, rText } from '../core';

function Field({ label, children }) {
  return <View style={{ flex: 1, gap: 6 }}><Cap style={{ fontFamily: F.bodySemi }}>{label}</Cap>{children}</View>;
}

export default function Settings() {
  const { S, setSettings, importBackup, resetAll, toast, c } = useApp();
  const [w, setW] = useState(String(S.settings.waterGoal));
  const [g, setG] = useState(String(S.settings.glass));
  const [q, setQ] = useState(String(S.settings.dsaGoal || 2));
  const [title, setTitle] = useState('');
  const [stat, setStat] = useState('int');
  const [xp, setXp] = useState('10');
  const [grp, setGrp] = useState('morning');
  const [days, setDays] = useState('all');
  const [backup, setBackup] = useState('');
  const [armed, setArmed] = useState(false);
  const armTimer = useRef(null);
  useEffect(() => () => clearTimeout(armTimer.current), []);

  const input = [st.input, { backgroundColor: c.panel2, borderColor: c.line, color: c.ink }];

  const save = () => {
    setSettings({
      waterGoal: Math.min(6, Math.max(1, parseFloat(w) || 3)),
      glass: Math.min(1000, Math.max(100, parseInt(g, 10) || 250)),
      dsaGoal: Math.min(10, Math.max(1, parseInt(q, 10) || 2)),
    });
    toast('Targets saved');
  };
  const add = () => {
    const t = title.trim(); if (!t) { toast('Give the quest a name'); return; }
    const x = Math.min(60, Math.max(5, parseInt(xp, 10) || 10));
    setSettings({ custom: [...S.settings.custom, { id: 'c' + Date.now().toString(36), t, d: 'Your quest', r: { [stat]: x }, g: grp, days }] });
    setTitle(''); toast('Quest added');
  };
  const reset = () => {
    if (!armed) { setArmed(true); armTimer.current = setTimeout(() => setArmed(false), 4000); return; }
    clearTimeout(armTimer.current); setArmed(false); resetAll(); toast('Progress reset');
  };
  const dl = { all: 'Every day', wk: 'Weekdays', we: 'Weekends' };

  return (
    <View style={{ gap: SP.lg }}>
      <Card style={{ gap: SP.lg }}>
        <H>Targets</H>
        <View style={{ flexDirection: 'row', gap: SP.md }}>
          <Field label="Water (L)"><TextInput style={input} value={w} onChangeText={setW} keyboardType="decimal-pad" /></Field>
          <Field label="Glass (ml)"><TextInput style={input} value={g} onChangeText={setG} keyboardType="number-pad" /></Field>
          <Field label="Problems/day"><TextInput style={input} value={q} onChangeText={setQ} keyboardType="number-pad" /></Field>
        </View>
        <Btn title="Save targets" onPress={save} />
      </Card>

      <Card style={{ gap: SP.lg }}>
        <H>Add your own quest</H>
        <Field label="Quest"><TextInput style={input} value={title} onChangeText={setTitle} placeholder="Read 10 pages" placeholderTextColor={c.mut} maxLength={60} /></Field>
        <Field label="Stat"><Segment options={STATS.map((s) => [s.k, s.n])} value={stat} onChange={setStat} /></Field>
        <View style={{ flexDirection: 'row', gap: SP.md }}>
          <Field label="XP"><TextInput style={input} value={xp} onChangeText={setXp} keyboardType="number-pad" /></Field>
          <View style={{ flex: 2.4, gap: 6 }}><Cap style={{ fontFamily: F.bodySemi }}>When</Cap><Segment options={[['morning', 'Morning'], ['day', 'Day'], ['night', 'Night']]} value={grp} onChange={setGrp} /></View>
        </View>
        <Field label="Days"><Segment options={[['all', 'Every day'], ['wk', 'Weekdays'], ['we', 'Weekends']]} value={days} onChange={setDays} /></Field>
        <Btn title="Add quest" onPress={add} />
        {S.settings.custom.map((cq) => (
          <View key={cq.id} style={[st.cl, { borderTopColor: c.line }]}>
            <View style={{ flex: 1 }}><T weight="bold">{cq.t}</T><Cap>{rText(cq.r || { [cq.s]: cq.x })} · {GROUPS[cq.g]} · {dl[cq.days]}</Cap></View>
            <Btn title="Remove" variant="outline" onPress={() => { setSettings({ custom: S.settings.custom.filter((x) => x.id !== cq.id) }); toast('Quest removed'); }} />
          </View>
        ))}
      </Card>

      <Card style={{ gap: SP.lg }}>
        <View><H>Backup</H><Cap style={{ marginTop: SP.xs }}>Copy your data as JSON, or paste a backup back in. Backups from the web version work here too.</Cap></View>
        <Btn title="Copy backup" variant="outline" onPress={async () => { await Clipboard.setStringAsync(JSON.stringify(S)); toast('Backup copied'); }} />
        <TextInput style={[input, { height: 100, paddingTop: SP.md, textAlignVertical: 'top', fontSize: 14 }]} multiline value={backup} onChangeText={setBackup} placeholder="Paste a backup here" placeholderTextColor={c.mut} />
        <View style={{ flexDirection: 'row', gap: SP.sm }}>
          <Btn style={{ flex: 1 }} title="Import backup" variant="outline" onPress={() => { try { importBackup(backup); setBackup(''); toast('Backup imported'); } catch (e) { toast("That doesn't look like a backup"); } }} />
          <Btn style={{ flex: 1 }} title={armed ? 'Tap again to erase' : 'Reset progress'} color="#d32f2f" onPress={reset} />
        </View>
      </Card>
    </View>
  );
}

const st = StyleSheet.create({
  input: { height: 46, borderRadius: 12, borderWidth: 1, paddingHorizontal: SP.md, fontSize: 16, fontFamily: F.body },
  cl: { flexDirection: 'row', alignItems: 'center', gap: SP.md, paddingTop: SP.md, borderTopWidth: 1 },
});
