"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";

type Row = { id: number; date: string; time: string; personName: string; serviceName: string; how: string; name: string; email: string; phone: string; note: string; status: string };
const send = (body: object) => fetch("/api/owner", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

/** The firm's appointment book: navy desk, ruled paper, one folder tab per attorney. */
export default function OwnerPanel() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [asking, setAsking] = useState(0);
  const [changing, setChanging] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [who, setWho] = useState("All files");

  const load = useCallback(async () => {
    const r = await fetch("/api/owner", { cache: "no-store" });
    setRows(r.ok ? (await r.json()).list : null);
  }, []);
  useEffect(() => { load(); }, [load]);

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const r = await send({ action: "login", password: new FormData(e.currentTarget).get("password") });
    if (!r.ok) return setError((await r.json()).error);
    load();
  }

  async function change(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, f = new FormData(form), others = f.get("others") === "on";
    if (f.get("next") !== f.get("again")) return setMsg({ ok: false, text: "The two new passwords do not match." });
    const r = await send({ action: "password", current: f.get("current"), next: f.get("next"), others });
    if (!r.ok) return setMsg({ ok: false, text: (await r.json()).error });
    setChanging(false);
    setMsg({ ok: true, text: others ? "Password changed. Other devices were signed out." : "Password changed." });
  }

  if (rows === null)
    return (
      <main className="night grid min-h-dvh content-center px-5 py-16">
        <form onSubmit={login} className="letter mx-auto grid w-full max-w-md gap-5">
          <h1 className="m-0 text-4xl">Hartwell &amp; Rowe</h1>
          <p className="m-0 text-soft">The appointment book is private to the firm.</p>
          <label className="grid"><span className="legend">Password</span><input name="password" type="password" autoComplete="current-password" required className="field" /></label>
          <button className="btn justify-self-start">Sign in</button>
          {error && <p role="alert" className="m-0 font-semibold text-red-800">{error}</p>}
          <a className="link justify-self-start" href="/">Back to the website</a>
          <span aria-hidden className="wax">H&amp;R</span>
        </form>
      </main>
    );

  const active = rows.filter((r) => r.status === "active");
  const shown = rows.filter((r) => who === "All files" || r.personName === who);
  const dates = [...new Set(shown.map((r) => r.date))];

  return (
    <main className="min-h-dvh">
      <header className="night py-8">
        <div className="wrap flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="m-0 text-4xl">Appointment book</h1>
            <p className="m-0 text-white/70">Hartwell &amp; Rowe, {active.length} on the calendar</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-brass" onClick={load}>Refresh</button>
            <button className="btn btn-line" onClick={() => { setChanging(!changing); setMsg(null); }}>Change password</button>
            <button className="btn btn-line" onClick={async () => { await send({ action: "logout" }); setRows(null); setChanging(false); setMsg(null); }}>Sign out</button>
          </div>
        </div>
      </header>

      <div className="wrap pb-24">
      {changing && (
        <form onSubmit={change} className="folder mt-8 grid max-w-md gap-4">
          <h2 className="m-0 text-2xl">Change password</h2>
          <label className="grid"><span className="legend">Current password</span><input name="current" type="password" autoComplete="current-password" required className="field" /></label>
          <label className="grid"><span className="legend">New password (12 characters or more)</span><input name="next" type="password" autoComplete="new-password" required minLength={12} className="field" /></label>
          <label className="grid"><span className="legend">Repeat the new password</span><input name="again" type="password" autoComplete="new-password" required minLength={12} className="field" /></label>
          <label className="flex min-h-11 items-center gap-3"><input type="checkbox" name="others" defaultChecked className="size-5" />Sign out other devices</label>
          <div className="flex flex-wrap gap-3">
            <button className="btn">Save password</button>
            <button type="button" className="btn btn-line" onClick={() => { setChanging(false); setMsg(null); }}>Close</button>
          </div>
        </form>
      )}
      {msg && <p role={msg.ok ? "status" : "alert"} className={`mt-4 font-semibold ${msg.ok ? "" : "text-red-800"}`}>{msg.text}</p>}
        <div className="tabs">
          {["All files", "Hartwell", "Rowe"].map((p) => <button key={p} className="folder-tab" aria-pressed={who === p} onClick={() => setWho(p)}>{p}</button>)}
        </div>
        <div className="folder">
          {shown.length === 0 && <p className="m-0 text-soft">No upcoming bookings.</p>}
          {dates.map((d) => (
            <section key={d} className="mb-10 last:mb-0">
              <h2 className="m-0 border-b-2 border-ink pb-2 text-2xl">{day(d)}</h2>
              <ul className="m-0 list-none p-0">
                {shown.filter((r) => r.date === d).map((b) => {
                  const on = b.status === "active";
                  return (
                    <li key={b.id} className="grid gap-x-6 gap-y-2 border-b border-line py-5 [overflow-wrap:anywhere] md:grid-cols-[7rem_minmax(0,1fr)_auto]">
                      <p className={`m-0 text-2xl font-semibold ${on ? "text-accent" : "text-soft line-through"}`}>{b.time}</p>
                      <div className="min-w-0">
                        <p className="m-0 text-lg font-semibold">{b.name}</p>
                        <p className="m-0 text-soft">{b.serviceName}, {b.personName}, {b.how.toLowerCase()}</p>
                        <p className="m-0 flex flex-wrap gap-x-5"><a className="link" href={`mailto:${b.email}`}>{b.email}</a>{b.phone && <a className="link" href={`tel:${b.phone}`}>{b.phone}</a>}</p>
                        {b.note && <p className="m-0 border-l-4 border-[#d8ab57] pl-3 italic text-soft">{b.note}</p>}
                      </div>
                      <div className="flex flex-wrap items-start gap-2 md:justify-end">
                        {!on ? <span className="inline-block -rotate-6 rounded border-2 border-red-800 px-3 py-1 font-semibold text-red-800">Cancelled</span>
                          : asking === b.id ? (
                            <>
                              <button className="btn" onClick={async () => { await send({ action: "cancel", id: b.id }); setAsking(0); load(); }}>Yes, cancel it</button>
                              <button className="btn btn-line" onClick={() => setAsking(0)}>Keep</button>
                            </>
                          ) : <button className="btn btn-line" onClick={() => setAsking(b.id)}>Cancel booking</button>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
