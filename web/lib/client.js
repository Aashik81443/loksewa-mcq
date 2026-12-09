"use client";
import { useEffect, useState, useCallback } from "react";

export const BASE = process.env.NEXT_PUBLIC_BASE || "";
export const EXAM_START = new Date("2027-03-17T14:00:00+05:45"); // Paper I, 2083/12/03
export const NEGATIVE = 0.2;
export const SECONDS_PER_Q = 54;
export const pad = n => String(n).padStart(3, "0");
export const net = (c, w) => Math.round((c - NEGATIVE * w) * 10) / 10;
export const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
export const fmtDate = (iso, opts = { weekday: "short", day: "numeric", month: "short" }) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", opts);
export const daysLeft = () => Math.max(0, Math.ceil((EXAM_START - new Date()) / 86400000));

function get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }
function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new Event("ls-store")); } catch {} }

// Same keys as the first version, so earlier progress carries over.
export function useStore(key, initial) {
  const k = "lsmcq." + key;
  const [val, setVal] = useState(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setVal(get(k, initial)); setReady(true);
    const on = () => setVal(get(k, initial));
    window.addEventListener("ls-store", on); window.addEventListener("storage", on);
    return () => { window.removeEventListener("ls-store", on); window.removeEventListener("storage", on); };
  }, [k]); // eslint-disable-line
  const save = useCallback(v => { const nv = typeof v === "function" ? v(get(k, initial)) : v; set(k, nv); setVal(nv); }, [k]); // eslint-disable-line
  return [val, save, ready];
}

export async function saveOffline(index, onProgress) {
  if (!("caches" in window)) throw new Error("unsupported");
  const pages = ["/", "/days/", "/guide/", "/written/", "/mistakes/", "/practice/", "/settings/",
    ...index.filter(d => d.count).map(d => `/day/${d.day}/`)].map(p => BASE + p);
  const data = [`${BASE}/data/index.json`, `${BASE}/data/gk-bank.json`, ...index.filter(d => d.count).map(d => `${BASE}/data/day${pad(d.day)}.json`)];
  const c = await caches.open("lsprep-v2");
  const assets = new Set();
  let n = 0; const total = pages.length + data.length;
  for (const u of pages) {
    const r = await fetch(u, { cache: "no-cache" });
    if (r.ok) {
      const html = await r.clone().text();
      await c.put(u, r);
      for (const m of html.matchAll(/(?:src|href)="(\/loksewa-mcq\/_next\/[^"]+)"/g)) assets.add(m[1]);
    }
    onProgress(++n, total);
  }
  for (const u of data) { const r = await fetch(u, { cache: "no-cache" }); if (r.ok) await c.put(u, r); onProgress(++n, total); }
  for (const u of assets) { try { const r = await fetch(u); if (r.ok) await c.put(u, r); } catch {} }
}

/* ---------- theme ---------- */
export const ACCENTS = [
  { id: "blue", name: "Flag blue", light: "#003893", dark: "#8db1ff" },
  { id: "crimson", name: "Crimson", light: "#b3122e", dark: "#ff8fa0" },
  { id: "teal", name: "Teal", light: "#0f6e78", dark: "#6fd0da" },
  { id: "purple", name: "Purple", light: "#5b2a9e", dark: "#c3a3ff" },
  { id: "saffron", name: "Saffron", light: "#b45309", dark: "#f6b36b" },
  { id: "slate", name: "Slate", light: "#334155", dark: "#cbd5e1" },
];
export function applyTheme({ mode = "system", accent = "blue" } = {}) {
  const el = document.documentElement;
  if (mode === "system") el.removeAttribute("data-mode"); else el.setAttribute("data-mode", mode);
  el.setAttribute("data-accent", accent);
  const dark = mode === "dark" || (mode === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  const a = ACCENTS.find(x => x.id === accent) || ACCENTS[0];
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#0e131b" : a.light);
}
