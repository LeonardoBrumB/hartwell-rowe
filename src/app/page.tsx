import Firm from "@/components/Firm";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-white/15 bg-ink text-white">
        <div className="wrap flex min-h-18 items-center justify-between gap-4">
          <a href="#top" className="link font-display text-2xl">Hartwell &amp; Rowe</a>
          <nav aria-label="Main" className="flex items-center gap-7">
            <a className="link hidden! md:inline-flex!" href="#practice">Practice areas</a>
            <a className="link hidden! md:inline-flex!" href="#process">How it works</a>
            <a className="link hidden! md:inline-flex!" href="#faq">Questions</a>
            <a className="btn btn-brass" href="#book">Consultation</a>
          </nav>
        </div>
      </header>
      <main id="top">
        <section className="night hero" aria-labelledby="hero-h">
          <div className="wrap grid items-center gap-14 py-20 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <h1 id="hero-h" className="inked">
                <span>Clear advice for </span>
                <span>the moments that </span>
                <span>change things.</span>
              </h1>
              <svg className="flourish" viewBox="0 0 420 40" aria-hidden="true"><path d="M4 28C70 8 130 6 176 18s52 20 76 8 8-24-6-14-6 24 34 20 84-18 136-24" pathLength={1} /></svg>
              <p className="max-w-lg text-lg text-white/80">Family, estate, property, work and small business law, explained in plain language before you commit to anything.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#start" className="btn btn-brass">Find your starting point</a>
                <a href="#practice" className="btn btn-line">See practice areas</a>
              </div>
            </div>
            <figure className="letter">
              <figcaption>Your first meeting</figcaption>
              <ul className="ticks">
                <li>We listen to what happened</li>
                <li>We check for any conflict of interest</li>
                <li>You hear your options in plain words</li>
                <li>Fees and timing are put in writing</li>
                <li>Nothing starts until you sign</li>
              </ul>
              <span className="wax" aria-hidden="true">H&amp;R</span>
            </figure>
          </div>
        </section>
        <Firm />
      </main>
      <footer className="signoff">
        <div className="wrap py-20">
          <div data-reveal className="close">
            <p className="m-0 font-display text-3xl italic">With care,</p>
            <p className="signature">Hartwell &amp; Rowe</p>
          </div>
          <dl className="ps">
            <div><dt>Office hours</dt><dd>Monday to Friday, 9:00 am to 5:00 pm</dd></div>
            <div><dt>Ways to meet</dt><dd>Video call, phone or in the office</dd></div>
            <div><dt>P.S.</dt><dd>Please do not send private details before we agree to meet.</dd></div>
          </dl>
          <p className="m-0 mt-10 border-t border-line pt-6 text-sm text-soft">Concept project for portfolio use. Hartwell &amp; Rowe is not a real law firm, and nothing on this page is legal advice.</p>
        </div>
      </footer>
    </>
  );
}
