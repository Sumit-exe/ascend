import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useApp } from './store';
import { F, R, SP, mix } from './theme';
import { SN } from './core';

export function Card({ style, children }) {
  const { c } = useApp();
  return <View style={[s.card, { backgroundColor: c.panel, borderColor: c.line }, style]}>{children}</View>;
}

export function H({ size = 18, color, style, children, ...p }) {
  const { c } = useApp();
  return <Text {...p} style={[{ fontFamily: F.disp, fontSize: size, lineHeight: Math.round(size * 1.15), color: color || c.ink }, style]}>{children}</Text>;
}

export function T({ size = 15, color, weight = 'reg', style, children, ...p }) {
  const { c } = useApp();
  const fam = { reg: F.body, med: F.bodyMed, semi: F.bodySemi, bold: F.bodyBold }[weight];
  return <Text {...p} style={[{ fontFamily: fam, fontSize: size, lineHeight: Math.round(size * 1.4), color: color || c.ink }, style]}>{children}</Text>;
}

export function Cap({ style, children, ...p }) {
  const { c } = useApp();
  return <T size={13} color={c.mut} style={style} {...p}>{children}</T>;
}

export function Head({ title, right, style }) {
  return (
    <View style={[s.head, style]}>
      <H>{title}</H>
      {typeof right === 'string' ? <Cap>{right}</Cap> : right}
    </View>
  );
}

export function Tags({ r, align = 'flex-end', column }) {
  const { c } = useApp();
  return (
    <View style={{ flexDirection: column ? 'column' : 'row', flexWrap: 'wrap', gap: column ? 0 : SP.sm, alignItems: align, justifyContent: align }}>
      {Object.entries(r).map(([k, v]) => <H key={k} size={13} color={c[k]}>+{v} {SN[k]}</H>)}
    </View>
  );
}

export function Progress({ value, color }) {
  const { c } = useApp();
  return (
    <View style={[s.prog, { backgroundColor: c.cell }]}>
      <View style={{ width: `${Math.max(0, Math.min(100, value * 100))}%`, height: '100%', borderRadius: 99, backgroundColor: color }} />
    </View>
  );
}

export function Btn({ title, onPress, variant = 'solid', color, style, disabled }) {
  const { c } = useApp();
  const bg = variant === 'solid' ? (color || c.ink) : 'transparent';
  const fg = variant === 'solid' ? (color ? '#fff' : c.bg) : (color || c.ink);
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.btn, { backgroundColor: bg, borderColor: variant === 'outline' ? (color || c.line) : bg, opacity: disabled ? 0.4 : pressed ? 0.8 : 1 }, style]}>
      <H size={15} color={fg} style={{ textAlign: 'center' }}>{title}</H>
    </Pressable>
  );
}

export function StepBtn({ label, onPress, color, filled, disabled }) {
  const { c } = useApp();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label === '+' ? 'Add one' : 'Remove one'} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.step, { backgroundColor: filled ? color : c.panel2, borderColor: filled ? color : c.line, opacity: disabled ? 0.35 : pressed ? 0.75 : 1 }]}>
      <Text style={{ fontSize: 22, lineHeight: 24, color: filled ? '#fff' : c.ink, fontFamily: F.bodySemi }}>{label}</Text>
    </Pressable>
  );
}

export function Check({ on, color }) {
  return (
    <View style={[s.ck, { borderColor: color, backgroundColor: on ? color : 'transparent' }]}>
      {on && <Svg width={16} height={16} viewBox="0 0 16 16"><Path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></Svg>}
    </View>
  );
}

export function QuestRow({ q, on, onPress }) {
  const { c } = useApp();
  const col = c[Object.keys(q.r)[0]];
  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: on }} onPress={onPress}
      style={({ pressed }) => [s.q, { backgroundColor: on ? mix(col, c.panel, 0.12) : c.panel2, borderColor: on ? mix(col, c.line, 0.45) : c.line, opacity: pressed ? 0.85 : 1 }]}>
      <Check on={on} color={col} />
      <View style={{ flex: 1 }}>
        <T weight="semi" style={on && { textDecorationLine: 'line-through', color: c.mut }}>{q.t}</T>
        {!!q.d && <Cap>{q.d}</Cap>}
      </View>
      <Tags r={q.r} column />
    </Pressable>
  );
}

export function Segment({ options, value, onChange }) {
  const { c } = useApp();
  return (
    <View style={[s.seg, { backgroundColor: c.panel2, borderColor: c.line }]}>
      {options.map(([v, label]) => {
        const on = v === value;
        return (
          <Pressable key={v} onPress={() => onChange(v)} accessibilityRole="button" accessibilityState={{ selected: on }}
            style={[s.segItem, on && { backgroundColor: c.ink }]}>
            <T size={13} weight="semi" color={on ? c.bg : c.mut} numberOfLines={1}>{label}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

export const s = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: R, padding: SP.xl },
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: SP.sm },
  prog: { height: 8, borderRadius: 99, overflow: 'hidden' },
  btn: { minHeight: 46, borderRadius: 12, borderWidth: 1, paddingHorizontal: SP.lg, alignItems: 'center', justifyContent: 'center' },
  step: { width: 44, height: 44, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  ck: { width: 26, height: 26, borderRadius: 8, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  q: { flexDirection: 'row', alignItems: 'center', gap: SP.md, padding: SP.md, borderRadius: 14, borderWidth: 1, minHeight: 60 },
  seg: { flexDirection: 'row', borderRadius: 12, borderWidth: 1, padding: 3, gap: 3 },
  segItem: { flex: 1, minHeight: 38, borderRadius: 9, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
});
