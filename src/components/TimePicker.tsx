"use client";
import { useEffect, useRef, useState } from "react";

export const label = (min: number) => `${((Math.floor(min / 60) + 11) % 12) + 1}:${String(min % 60).padStart(2, "0")} ${min < 720 ? "am" : "pm"}`;
const slots = Array.from({ length: 16 }, (_, i) => 540 + i * 30); // 9:00 am to 4:30 pm

export default function TimePicker({ value, onChange, taken = [] }: { value: number; onChange: (v: number) => void; taken?: number[] }) {
  const [phase, setPhase] = useState<"closed" | "open" | "closing">("closed");
  const open = phase === "open";
  const close = () => setPhase((p) => (p !== "open" ? p : matchMedia("(prefers-reduced-motion: reduce)").matches ? "closed" : "closing"));
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current!.contains(e.target as Node)) close(); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { close(); toggle.current!.focus(); } };
    addEventListener("pointerdown", outside);
    addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", outside); removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div ref={root} className="time">
      <button ref={toggle} type="button" className="field time-toggle" aria-expanded={open} aria-controls="time-panel" onClick={() => (open ? close() : setPhase("open"))}>
        {value ? label(value) : "Choose a time"}
      </button>
      {phase !== "closed" && (
        <div id="time-panel" role="group" aria-label="Time" className={`time-panel ${phase === "closing" ? "closing" : ""}`} onAnimationEnd={(e) => { if (e.target === e.currentTarget && phase === "closing") setPhase("closed"); }}>
          {slots.map((m) => (
            <button key={m} type="button" className="slot" disabled={taken.includes(m)} aria-label={taken.includes(m) ? `${label(m)}, already booked` : undefined} aria-pressed={value === m} onClick={() => { onChange(m); close(); toggle.current!.focus(); }}>{label(m)}</button>
          ))}
        </div>
      )}
    </div>
  );
}
