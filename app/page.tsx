import Link from 'next/link';
import { ImageConverter } from './components/ImageConverter';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="card heroCard">
          <span className="eyebrow">Free online image converter</span>
          <h1>PNG to JPG in seconds.</h1>
          <p className="lead">
            Convert PNG to JPG directly in your browser with fast previews, adjustable quality, and zero sign-up friction.
            Great for website uploads, email attachments, and social posts.
          </p>
          <div className="ctaRow">
            <Link className="button buttonPrimary" href="#converter">Start converting</Link>
            <Link className="button buttonSecondary" href="/about">Why this tool exists</Link>
          </div>
          <div className="kpis">
            <div className="card kpi"><strong>100%</strong><span className="helper">Browser-side conversion</span></div>
            <div className="card kpi"><strong>0 uploads</strong><span className="helper">Your image stays on your device</span></div>
            <div className="card kpi"><strong>1 tap</strong><span className="helper">Simple mobile workflow</span></div>
          </div>
        </div>
        <div id="converter"><ImageConverter /></div>
      </section>

      <section className="card section">
        <h2 style={{ marginTop: 0 }}>Why use a PNG to JPG converter?</h2>
        <div className="featureGrid">
          <article>
            <h3>Smaller file sizes</h3>
            <p className="helper">JPG often creates lighter images, which helps with sharing, uploads, and speed.</p>
          </article>
          <article>
            <h3>Works across devices</h3>
            <p className="helper">Open the tool on desktop, tablet, or mobile. No installs or accounts required.</p>
          </article>
          <article>
            <h3>Private by default</h3>
            <p className="helper">The conversion runs locally in the browser, so your file is not sent to a server.</p>
          </article>
        </div>
      </section>

      <section className="card section">
        <h2 style={{ marginTop: 0 }}>How to convert PNG to JPG</h2>
        <ol className="helper">
          <li>Choose or drag in a PNG image.</li>
          <li>Set the JPG quality level you want.</li>
          <li>Preview the converted result.</li>
          <li>Download the JPG file instantly.</li>
        </ol>
      </section>

      <section className="card section">
        <h2 style={{ marginTop: 0 }}>PNG to JPG FAQ</h2>
        <div className="faqGrid">
          <article>
            <h3>Can I convert transparent PNG files?</h3>
            <p className="helper">Yes. JPG does not support transparency, so transparent areas are filled with white.</p>
          </article>
          <article>
            <h3>Do I need to install anything?</h3>
            <p className="helper">No. This is a simple browser-based PNG to JPG converter.</p>
          </article>
          <article>
            <h3>Is there a limit?</h3>
            <p className="helper">The main limit is your browser memory. For normal web images, it should feel instant.</p>
          </article>
          <article>
            <h3>Does this work on phones?</h3>
            <p className="helper">Yes. The interface is responsive and easy to use on touch devices.</p>
          </article>
        </div>
      </section>
    </>
  );
}
