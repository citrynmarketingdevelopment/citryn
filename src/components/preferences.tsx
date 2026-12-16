"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

const EVENT = "citryn-preferences";
const volatilePreferences = { theme: "system", paused: "false" };
function snapshot() {
  let theme = "system", paused = "false";
  try { theme = localStorage.getItem("citryn-theme") || "system"; paused = localStorage.getItem("citryn-paused") || "false"; } catch { ({theme, paused} = volatilePreferences); }
  return [theme, paused, matchMedia("(prefers-color-scheme: dark)").matches, matchMedia("(prefers-reduced-motion: reduce)").matches].join("|");
}
function subscribe(fn: () => void) {
  const color = matchMedia("(prefers-color-scheme: dark)");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener(EVENT, fn); window.addEventListener("storage", fn);
  color.addEventListener("change", fn); motion.addEventListener("change", fn);
  return () => { window.removeEventListener(EVENT, fn); window.removeEventListener("storage", fn); color.removeEventListener("change", fn); motion.removeEventListener("change", fn); };
}
type Preferences = { theme: string; resolved: "light" | "dark"; paused: boolean; reduced: boolean; update: (key: "theme" | "paused", value: string) => void };
const Context = createContext<Preferences>({ theme: "system", resolved: "light", paused: false, reduced: false, update: () => {} });
export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const value = useSyncExternalStore(subscribe, snapshot, () => "system|false|false|false");
  const [theme, pause, dark, reduce] = value.split("|");
  const resolved = theme === "dark" || (theme === "system" && dark === "true") ? "dark" : "light";
  const paused = pause === "true", reduced = reduce === "true";
  useEffect(() => {
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.paused = String(paused || reduced);
    window.dispatchEvent(new Event("citryn-render-settings"));
  }, [resolved, paused, reduced]);
  function update(key: "theme" | "paused", val: string) {
    volatilePreferences[key] = val;
    try { localStorage.setItem(`citryn-${key}`, val); } catch {}
    window.dispatchEvent(new Event(EVENT));
  }
  return <Context.Provider value={{ theme, resolved, paused, reduced, update }}>{children}</Context.Provider>;
}
export const usePreferences = () => useContext(Context);

export const themeScript = `(function(){try{var t=localStorage.getItem('citryn-theme')||'system';document.documentElement.dataset.theme=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t;document.documentElement.dataset.paused=String(localStorage.getItem('citryn-paused')==='true'||matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}})()`;
