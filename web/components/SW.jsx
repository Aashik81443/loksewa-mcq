"use client";
import { useEffect } from "react";
import { BASE, applyTheme } from "@/lib/client";
export default function SW() {
  useEffect(() => { try { applyTheme(JSON.parse(localStorage.getItem("lsmcq.theme") || "{}")); } catch {} }, []);
  useEffect(() => { if ("serviceWorker" in navigator) navigator.serviceWorker.register(`${BASE}/sw.js`, { scope: `${BASE}/` }).catch(() => {}); }, []);
  return null;
}
