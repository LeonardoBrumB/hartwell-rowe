"use client";
import { FormEvent, useEffect, useState } from "react";
import TimePicker, { label } from "@/components/TimePicker";
import { areas, situations } from "@/components/data";

type Meeting = { id: number; topic: string; who: string; how: string; name: string; at: number };
const hows = ["Video call", "In the office", "Phone"];
const lawyers = ["Hartwell", "Rowe"];
const dayText = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const steps = [
  ["You tell us what happened", "A short message or call. We check that we can take the matter and that there is no conflict of interest."],
  ["We meet and listen", "You get your options in plain language, including what each could cost and how long it could take."],
  ["You decide", "Nothing starts until you have read and signed a written engagement letter."],
];
const faqs = [
  ["Does sending a message make you my lawyer?", "No. An attorney-client relationship only starts with a signed engagement letter."],
  ["How are fees handled?", "Fees depend on the matter. They are explained at the first meeting and written into the engagement letter."],
  ["Can we meet online?", "Yes. A first meeting can be a video call, a phone call or a visit to the office."],
  ["What if you are not the right firm?", "We say so early and suggest where else to look."],
  ["What should I not send?", "Leave private or sensitive details out of a first message. Share them once the firm has agreed to meet."],
];
const areaName = (id: string) => areas.find((a) => a.id === id)!.name;
const scrollTo_ = (id: string) => document.getElementById(id)!.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

export default function Firm() {
  const [situation, setSituation] = useState("family");
  const [area, setArea] = useState("family");
  const [item, setItem] = useState("");
  const [faq, setFaq] = useState(-1);
  const [topic, setTopic] = useState("");
  const [who, setWho] = useState("");
  const [how, setHow] = useState("");
  const [days, setDays] = useState<Date[]>([]);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(0);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [asking, setAsking] = useState(0);
  const [now, setNow] = useState(0);
  const [toast, setToast] = useState<{ id: number; title: string; text: string } | null>(null);

  useEffect(() => {
    const list: Date[] = [];
    for (let i = 1; list.length < 12; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      d.setHours(0, 0, 0, 0);
      const holiday = (d.getMonth() === 11 && d.getDate() === 25) || (d.getMonth() === 0 && d.getDate() === 1);
      if (d.getDay() !== 0 && d.getDay() !== 6 && !holiday) list.push(d);
    }
    setDays(list);
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (!sent) return; const t = setTimeout(() => setSent(false), 5000); return () => clearTimeout(t); }, [sent]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 5000); return () => clearTimeout(t); }, [toast]);

  const changed = () => { setError(""); setSent(false); };
  const ask = (id: string, text = "") => { setTopic(id); if (text) setNote(`I have a question about: ${text.toLowerCase()}.`); changed(); scrollTo_("book"); };
  // one calendar per attorney: a booked day and time is closed for that attorney, whatever the topic
  const takenOn = (d: number, w = who) => meetings.filter((m) => m.who === w).map((m) => new Date(m.at)).filter((x) => new Date(x).setHours(0, 0, 0, 0) === d).map((x) => x.getHours() * 60 + x.getMinutes());
  const s = situations.find((x) => x.id === situation)!;
  const a = areas.find((x) => x.id === area)!;

  const book = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sent) return;
    if (!topic) return setError("Choose a topic first.");
    if (!who) return setError("Choose an attorney first.");
    if (!how) return setError("Choose how to meet first.");
    if (!day) return setError("Choose a day first.");
    if (!time) return setError("Choose a time first.");
    if (takenOn(day).includes(time)) return setError("That time is already booked with this attorney. Choose another one.");
    const at = new Date(day);
    at.setHours(Math.floor(time / 60), time % 60, 0, 0);
    const name = String(new FormData(e.currentTarget).get("name")).trim();
    if (!name) return setError("Enter your name first.");
    const id = Date.now();
    setNow(id);
    setMeetings((l) => [{ id, topic, who, how, name, at: at.getTime() }, ...l]);
    setToast({ id, title: "Consultation requested", text: `${areaName(topic)} with ${who}, ${dayText(at)} at ${label(time)}.` });
    e.currentTarget.reset();
    setTopic(""); setWho(""); setHow(""); setDay(0); setTime(0); setNote(""); setError("");
    setSent(true);
  };

  return (
    <>
      <section id="start" className="wrap py-24" aria-labelledby="start-h">
        <h2 id="start-h" className="h2">What brought you here?</h2>
        <div className="mt-6 grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-3" role="group" aria-label="Choose a situation">
            {situations.map((x) => <button key={x.id} type="button" aria-pressed={situation === x.id} onClick={() => setSituation(x.id)} className="choice">{x.label}</button>)}
          </div>
          <div aria-live="polite" className="memo self-start">
            <div key={s.id} className="write-in">
              <p className="memo-head">Memo: your first meeting</p>
              <h3 className="m-0 text-3xl">{areaName(s.id)}</h3>
              <p className="mt-4 mb-2 font-semibold">Useful to bring</p>
              <ul className="ticks">{s.bring.map((b) => <li key={b}>{b}</li>)}</ul>
              <button type="button" className="btn mt-7" onClick={() => ask(s.id)}>Book this consultation</button>
            </div>
          </div>
        </div>
      </section>

      <section id="practice" className="cabinet py-24" aria-labelledby="practice-h">
        <div className="wrap">
          <h2 id="practice-h" className="h2">Practice areas</h2>
          <p className="max-w-xl text-soft">Open a file, then pick a subject to see what it covers.</p>
          <div role="group" aria-label="Practice area files" className="tabs">
            {areas.map((x) => <button key={x.id} type="button" className="folder-tab" aria-pressed={area === x.id} onClick={() => { setArea(x.id); setItem(""); }}>{x.tab}</button>)}
          </div>
          <div key={a.id} className="folder">
            <h3 className="m-0 text-4xl">{a.name}</h3>
            <ul className="matters">
              {a.items.map(([name, text]) => (
                <li key={name}>
                  <button type="button" className="matter" aria-expanded={item === name} onClick={() => setItem(item === name ? "" : name)}><span>{name}</span><i aria-hidden="true" /></button>
                  <div className="drawer" data-open={item === name} inert={item !== name}>
                    <div>
                      <p className="m-0 text-soft">{text}</p>
                      <button type="button" className="btn btn-line mt-3 mb-4" onClick={() => ask(a.id, name)}>Ask about this</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="process" className="wrap py-24" aria-labelledby="process-h">
        <h2 id="process-h" className="h2">How it works</h2>
        <ol data-reveal className="path">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span className="seal" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-4 mb-2 text-2xl">{t}</h3>
              <p className="m-0 text-soft">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="faq" className="wrap grid gap-8 pb-24 md:grid-cols-[1fr_1.6fr]" aria-labelledby="faq-h">
        <h2 id="faq-h" className="h2">Questions people ask first</h2>
        <div>
          {faqs.map(([q, ans], i) => (
            <div key={q} className="border-b border-line">
              <h3 className="m-0"><button type="button" className="matter q" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}><span>{q}</span><i aria-hidden="true" /></button></h3>
              <div className="drawer" data-open={faq === i} inert={faq !== i}><div><p className="mt-0 text-soft">{ans}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      {toast && <div key={toast.id} className="toast" role="status"><b>{toast.title}</b><span>{toast.text}</span></div>}

      <section id="book" className="night py-24" aria-labelledby="book-h">
        <div className="wrap grid gap-14 lg:grid-cols-[1.25fr_1fr]">
          <form onSubmit={book} className="sheet-form">
            <h2 id="book-h" className="h2">Book a consultation</h2>
            <fieldset>
              <legend>Topic</legend>
              <div className="flex flex-wrap gap-2">{areas.map((x) => <button key={x.id} type="button" className="chip" aria-pressed={topic === x.id} onClick={() => { setTopic(x.id); changed(); }}>{x.name}</button>)}</div>
            </fieldset>
            <fieldset>
              <legend>Attorney</legend>
              <div className="flex flex-wrap gap-2">{lawyers.map((w) => <button key={w} type="button" className="chip" aria-pressed={who === w} onClick={() => { setWho(w); if (takenOn(day, w).includes(time)) setTime(0); changed(); }}>{w}</button>)}</div>
            </fieldset>
            <fieldset>
              <legend>How to meet</legend>
              <div className="flex flex-wrap gap-2">{hows.map((h) => <button key={h} type="button" className="chip" aria-pressed={how === h} onClick={() => { setHow(h); changed(); }}>{h}</button>)}</div>
            </fieldset>
            <fieldset>
              <legend>Day</legend>
              <div className="scroller">
                {days.map((d) => <button key={d.getTime()} type="button" className="day" aria-pressed={day === d.getTime()} onClick={() => { setDay(d.getTime()); if (takenOn(d.getTime()).includes(time)) setTime(0); changed(); }}><span>{d.toLocaleDateString("en-US", { weekday: "short" })}</span><b>{d.getDate()}</b><span>{d.toLocaleDateString("en-US", { month: "short" })}</span></button>)}
              </div>
            </fieldset>
            <div><span className="legend">Time</span><TimePicker value={time} taken={takenOn(day)} onChange={(v) => { setTime(v); changed(); }} /></div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid"><span className="legend">Name</span><input name="name" className="field" autoComplete="name" required /></label>
              <label className="grid"><span className="legend">Email</span><input name="email" type="email" className="field" autoComplete="email" required /></label>
            </div>
            <label className="grid"><span className="legend">What is going on? (optional)</span><textarea name="note" className="field" rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></label>
            <button className={`btn justify-self-start ${sent ? "done" : ""}`} aria-disabled={sent}>{sent ? "Requested" : "Request consultation"}</button>
            {error && <p role="alert" className="m-0 font-semibold">{error}</p>}
          </form>

          <div className="min-w-0">
            <h3 className="m-0 text-3xl">Your consultations</h3>
            {meetings.length === 0 ? <p className="mt-4 text-white/75">Nothing booked yet. Your requests show up here.</p> : (
              <ul className="mt-5 grid list-none gap-4 p-0">
                {meetings.map((m) => {
                  const at = new Date(m.at);
                  return (
                    <li key={m.id} className="ticket">
                      <p className="m-0 font-display text-2xl">{areaName(m.topic)}</p>
                      <p className="mt-1 mb-0">{dayText(at)} at {label(at.getHours() * 60 + at.getMinutes())}, {m.how.toLowerCase()} with {m.who}, for {m.name}</p>
                      {m.at - now < 2 * 60 * 60 * 1000 ? <p className="mb-0 text-sm">Less than 2 hours to go, so this can no longer be cancelled.</p> : asking === m.id ? (
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <b className="w-full">Cancel this consultation?</b>
                          <button type="button" className="btn" onClick={() => { setMeetings((l) => l.filter((x) => x.id !== m.id)); setAsking(0); setToast({ id: Date.now(), title: "Cancelled", text: "That time is free again." }); }}>Yes, cancel</button>
                          <button type="button" className="btn btn-line" onClick={() => setAsking(0)}>Keep it</button>
                        </div>
                      ) : <button type="button" className="btn btn-line mt-4" onClick={() => { setNow(Date.now()); setAsking(m.id); }}>Cancel consultation</button>}
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="mt-6 text-sm text-white/75">You can cancel up to 2 hours before. This is a concept website: nothing you type here is sent or saved.</p>
          </div>
        </div>
      </section>
    </>
  );
}
