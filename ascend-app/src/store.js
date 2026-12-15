import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEF_SETTINGS, emptyDay, levelOf, titleOf, totals, glassesGoal, keyOf } from './core';
import { palette } from './theme';

const KEY = 'ascend.v1';
const THEME_KEY = 'ascend.theme';
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [S, setS] = useState({ settings: { ...DEF_SETTINGS }, days: {} });
  const [loaded, setLoaded] = useState(false);
  const [themePref, setThemePref] = useState(null); // null = follow the phone
  const [toastMsg, setToastMsg] = useState('');
  const [levelUp, setLevelUp] = useState(null);
  const sys = useColorScheme();
  const toastTimer = useRef(null);
  const saveTimer = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const [raw, t] = await Promise.all([AsyncStorage.getItem(KEY), AsyncStorage.getItem(THEME_KEY)]);
        if (raw) { const p = JSON.parse(raw); if (p?.settings) setS({ settings: { ...DEF_SETTINGS, ...p.settings }, days: p.days || {} }); }
        if (t === 'light' || t === 'dark') setThemePref(t);
      } catch (e) { /* start fresh */ }
      setLoaded(true);
    })();
  }, []);

  // Save after each change, coalesced into one write per pause.
  useEffect(() => {
    if (!loaded) return;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => { AsyncStorage.setItem(KEY, JSON.stringify(S)).catch(() => {}); }, 300);
  }, [S, loaded]);

  const toast = useCallback((m) => {
    setToastMsg(m); clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 1600);
  }, []);

  const editDay = useCallback((k, fn) => {
    setS((prev) => {
      const before = levelOf(totals(prev.days).total);
      const d = JSON.parse(JSON.stringify(prev.days[k] || emptyDay(prev.settings)));
      d.done = d.done || {}; d.dsa = d.dsa || { e: 0, m: 0, h: 0 };
      fn(d); d.ts = Date.now();
      const days = { ...prev.days, [k]: d };
      const after = levelOf(totals(days).total);
      if (after > before) setTimeout(() => setLevelUp({ level: after, title: titleOf(after) }), 0);
      return { ...prev, days };
    });
  }, []);

  const setSettings = useCallback((patch) => {
    setS((prev) => {
      const settings = { ...prev.settings, ...patch, ts: Date.now() };
      const k = keyOf(new Date());
      const days = prev.days[k] ? { ...prev.days, [k]: { ...prev.days[k], wg: glassesGoal(settings), ts: Date.now() } } : prev.days;
      return { settings, days };
    });
  }, []);

  const importBackup = useCallback((text) => {
    const p = JSON.parse(text);
    if (!p?.settings || !p?.days) throw new Error('not a backup');
    const days = {};
    for (const k of Object.keys(p.days)) if (/^\d{4}-\d\d-\d\d$/.test(k)) days[k] = p.days[k];
    setS((prev) => ({ settings: { ...DEF_SETTINGS, ...p.settings, ts: Date.now() }, days: { ...prev.days, ...days } }));
  }, []);

  const resetAll = useCallback(() => setS((prev) => ({ ...prev, days: {} })), []);

  const isDark = (themePref || sys || 'light') === 'dark';
  const toggleTheme = useCallback(() => {
    const t = isDark ? 'light' : 'dark';
    setThemePref(t); AsyncStorage.setItem(THEME_KEY, t).catch(() => {});
  }, [isDark]);

  const value = { S, loaded, editDay, setSettings, importBackup, resetAll, toast, toastMsg, levelUp, setLevelUp, isDark, toggleTheme, c: palette(isDark) };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
