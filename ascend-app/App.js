import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { useFonts } from 'expo-font';
import { ChakraPetch_600SemiBold } from '@expo-google-fonts/chakra-petch/600SemiBold';
import { ChakraPetch_700Bold } from '@expo-google-fonts/chakra-petch/700Bold';
import { Barlow_400Regular } from '@expo-google-fonts/barlow/400Regular';
import { Barlow_500Medium } from '@expo-google-fonts/barlow/500Medium';
import { Barlow_600SemiBold } from '@expo-google-fonts/barlow/600SemiBold';
import { Barlow_700Bold } from '@expo-google-fonts/barlow/700Bold';
import { AppProvider, useApp } from './src/store';
import { H, T } from './src/ui';
import { F, HERO, HERO_INK, SP } from './src/theme';
import Today from './src/screens/Today';
import Stats from './src/screens/Stats';
import Plan from './src/screens/Plan';
import Settings from './src/screens/Settings';

export default function App() {
  const [fontsLoaded] = useFonts({ ChakraPetch_600SemiBold, ChakraPetch_700Bold, Barlow_400Regular, Barlow_500Medium, Barlow_600SemiBold, Barlow_700Bold });
  if (!fontsLoaded) return null;
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Shell />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const TABS = [
  ['today', 'Today', 'M4 12l5 5L20 6'],
  ['stats', 'Stats', 'M5 20V11M12 20V4M19 20v-6'],
  ['plan', 'Plan', 'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12'],
  ['settings', 'Settings', 'M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2'],
];

function Shell() {
  const { c, isDark, toggleTheme, loaded, toastMsg, levelUp, setLevelUp } = useApp();
  const ins = useSafeAreaInsets();
  const [tab, setTab] = useState('today');
  const scroll = useRef(null);
  const go = (t) => { setTab(t); scroll.current?.scrollTo({ y: 0, animated: false }); };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {/* Header */}
      <View style={[st.header, { paddingTop: ins.top + SP.sm, backgroundColor: c.panel, borderBottomColor: c.line }]}>
        <Svg width={24} height={24} viewBox="0 0 32 32"><Path d="M16 3 29 28H3Z" fill="none" stroke={c.acc} strokeWidth={3} strokeLinejoin="round" /><Path d="M16 13 21.5 24h-11Z" fill={c.acc} /></Svg>
        <H size={20} style={{ letterSpacing: 1.2, flex: 1 }}>ASCEND</H>
        <Pressable accessibilityRole="button" accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onPress={toggleTheme}
          style={[st.theme, { borderColor: c.line, backgroundColor: c.panel }]}>
          {isDark
            ? <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={c.ink} strokeWidth={2} strokeLinecap="round"><Circle cx={12} cy={12} r={4} /><Path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Svg>
            : <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={c.ink} strokeWidth={2} strokeLinejoin="round"><Path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></Svg>}
        </Pressable>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView ref={scroll} contentContainerStyle={st.content} keyboardShouldPersistTaps="handled">
          {loaded && (tab === 'today' ? <Today goPlan={() => go('plan')} /> : tab === 'stats' ? <Stats /> : tab === 'plan' ? <Plan /> : <Settings />)}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom tabs */}
      <View style={[st.tabs, { paddingBottom: Math.max(ins.bottom, SP.sm), backgroundColor: c.panel, borderTopColor: c.line }]}>
        {TABS.map(([k, label, d]) => {
          const on = tab === k, col = on ? c.acc : c.mut;
          return (
            <Pressable key={k} onPress={() => go(k)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={st.tab}>
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={col} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                {k === 'settings' && <Circle cx={12} cy={12} r={3} />}<Path d={d} />
              </Svg>
              <T size={12} weight="semi" color={col}>{label}</T>
            </Pressable>
          );
        })}
      </View>

      {!!toastMsg && (
        <View pointerEvents="none" style={[st.toast, { bottom: 84 + ins.bottom, backgroundColor: c.ink }]}>
          <Text numberOfLines={1} style={{ color: c.bg, fontFamily: F.disp, fontSize: 15 }}>{toastMsg}</Text>
        </View>
      )}

      <Modal visible={!!levelUp} transparent animationType="fade" onRequestClose={() => setLevelUp(null)}>
        <View style={st.overlay}>
          <View style={[st.lvbox, { borderColor: c.acc }]}>
            <H size={40} color={c.acc} style={{ textAlign: 'center' }}>LEVEL UP</H>
            <T color={HERO_INK} style={{ textAlign: 'center', opacity: 0.85, marginTop: SP.sm, marginBottom: SP.xl }}>You reached level {levelUp?.level}: {levelUp?.title}.</T>
            <Pressable onPress={() => setLevelUp(null)} style={[st.lvbtn, { backgroundColor: c.acc }]}><H size={16} color="#fff">Continue</H></Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const st = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: SP.sm + 2, paddingHorizontal: SP.lg, paddingBottom: SP.sm + 2, borderBottomWidth: 1 },
  theme: { width: 44, height: 44, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  content: { paddingHorizontal: 14, paddingTop: SP.xxl, paddingBottom: 48, maxWidth: 720, width: '100%', alignSelf: 'center' },
  tabs: { flexDirection: 'row', borderTopWidth: 1, paddingTop: 6, paddingHorizontal: SP.sm },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, minHeight: 52 },
  toast: { position: 'absolute', alignSelf: 'center', maxWidth: '90%', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 12 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: SP.xl },
  lvbox: { backgroundColor: HERO, borderWidth: 2, borderRadius: 24, padding: SP.xxl + 4, width: '100%', maxWidth: 340 },
  lvbtn: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
