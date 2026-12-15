import { View } from 'react-native';
import { useApp } from '../store';
import { Card, H, T, Cap } from '../ui';
import { SP } from '../theme';
import { SPLIT } from '../core';

const NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIPS = [
  ['Progressive overload', 'when you hit the top of the rep range on every set, add 2.5 kg next session.'],
  ['Rest', '2–3 min on heavy compounds, 60–90 s on isolation and supersets.'],
  ['Abs show at low body fat', 'eat slightly under maintenance with about 1.6 g of protein per kg of bodyweight. Training abs builds them; diet reveals them.'],
  ['Aesthetic priorities', 'lateral raises, pull-ups and incline press build the V-taper and upper chest.'],
  ['Athletic', 'do box jumps fresh and explosive, never to failure. Retest your 5K once a month.'],
  ['Short on time on a weekday', 'do the first 3 lifts, the 2 abs exercises and the 1 km, and skip the rest.'],
];

export default function Plan() {
  const { c } = useApp();
  const wd = new Date().getDay();
  return (
    <View style={{ gap: SP.lg }}>
      <Card style={{ paddingVertical: SP.xxl, marginBottom: SP.sm }}>
        <H size={24}>Strong, aesthetic and athletic</H>
        <Cap style={{ fontSize: 14, marginTop: SP.sm }}>
          Four gym days: Tuesday and Thursday in your 7:30 slot, plus Saturday and Sunday. Tuesday and Thursday each finish with 2 abs exercises and a 1 km run, Saturday adds arms and stretching, and Sunday ends with cardio and a 5K. Monday, Wednesday and Friday are rest days: use the morning for DSA.
        </Cap>
      </Card>

      {[1, 2, 3, 4, 5, 6, 0].map((d) => {
        const g = SPLIT[d], today = d === wd;
        return (
          <Card key={d} style={[!g && { backgroundColor: c.panel2 }, today && { borderColor: c.acc, borderWidth: 2 }]}>
            <Cap style={{ fontFamily: 'Barlow_600SemiBold' }}>{NAMES[d]}{today ? ' · today' : ''}</Cap>
            <H size={22} style={{ marginTop: 2 }}>{g ? g.name : 'Rest + DSA'}</H>
            <Cap style={{ fontSize: 14, marginTop: SP.xs + 2 }}>{g ? g.focus : 'No gym. Recover, and use 7:30–8:30 for a DSA session.'}</Cap>
            {g && g.blocks.map(([label, col, ex]) => (
              <View key={label} style={{ marginTop: SP.md + 2 }}>
                <T size={12} weight="bold" color={c[col]} style={{ marginBottom: 2 }}>{label}</T>
                {ex.map(([n, r]) => (
                  <View key={n} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: SP.md, paddingVertical: 7, borderTopWidth: 1, borderTopColor: c.line }}>
                    <T size={14} style={{ flex: 1 }}>{n}</T>
                    <H size={14} style={{ fontFamily: 'ChakraPetch_600SemiBold' }}>{r}</H>
                  </View>
                ))}
              </View>
            ))}
          </Card>
        );
      })}

      <Card style={{ paddingVertical: SP.xxl, marginTop: SP.sm }}>
        <H>Rules that make it work</H>
        <View style={{ gap: SP.sm, marginTop: SP.md }}>
          {TIPS.map(([b, t]) => (
            <View key={b} style={{ flexDirection: 'row', gap: SP.sm }}>
              <T color={c.mut}>•</T>
              <T size={14} color={c.mut} style={{ flex: 1 }}><T size={14} weight="bold">{b}:</T> {t}</T>
            </View>
          ))}
        </View>
      </Card>
    </View>
  );
}
