"use client";
import { useEffect } from "react";
import { Monitor, Sun, Moon, Check, Trash2 } from "lucide-react";
import { useStore, ACCENTS, applyTheme } from "@/lib/client";

export default function SettingsView() {
  const [theme, setTheme, ready] = useStore("theme", { mode: "system", accent: "blue" });
  const [, setResults] = useStore("results", {});
  const [, setRead] = useStore("read", {});
  const [, setWritten] = useStore("written", {});
  useEffect(() => { if (ready) applyTheme(theme); }, [theme, ready]);
  useEffect(() => { // follow the phone's setting live when in System mode
    const mq = matchMedia("(prefers-color-scheme: dark)"); const on = () => applyTheme(theme);
    mq.addEventListener("change", on); return () => mq.removeEventListener("change", on);
  }, [theme]);
  const mode = theme.mode || "system", accent = theme.accent || "blue";
  const set = patch => setTheme({ ...theme, ...patch });

  return (
    <div>
      <h1>Settings</h1>
      <p className="lede">Saved on this phone only.</p>

      <h2>Appearance</h2>
      <div className="seg3" role="radiogroup" aria-label="Theme">
        {[["system", "System", Monitor], ["light", "Light", Sun], ["dark", "Dark", Moon]].map(([k, t, I]) =>
          <button key={k} role="radio" aria-checked={mode === k} onClick={() => set({ mode: k })}><I size={22} />{t}</button>)}
      </div>
      <p className="meta">System follows your phone's dark mode setting.</p>

      <h2>Theme colour</h2>
      <div className="swatches" role="radiogroup" aria-label="Theme colour">
        {ACCENTS.map(a => (
          <button key={a.id} className="swatch" role="radio" aria-checked={accent === a.id} onClick={() => set({ accent: a.id })}>
            <span className="dot" style={{ background: a.light }}>{accent === a.id && <Check size={16} strokeWidth={3} />}</span>{a.name}
          </button>))}
      </div>
      <div className="box">
        <div className="meta">Preview</div>
        <button className="btn" tabIndex={-1}>Start all 30 questions</button>
        <div className="preview">
          <span className="opt sel" aria-hidden="true"><span className="bub">b</span><span>Selected</span></span>
          <span className="opt right" aria-hidden="true"><span className="bub">c</span><span>Correct</span></span>
        </div>
      </div>

      <h2>Your data</h2>
      <div className="list">
        <button className="row" onClick={() => { if (confirm("Delete all MCQ scores, read marks and typed answers on this phone? This cannot be undone.")) { setResults({}); setRead({}); setWritten({}); alert("Progress deleted."); } }}>
          <span className="ic" style={{ background: "var(--crimson-2)", color: "var(--crimson)" }}><Trash2 size={19} /></span>
          <span className="tx"><b className="danger">Delete my progress</b><small>Scores, read marks and typed written answers</small></span>
        </button>
      </div>
    </div>
  );
}
