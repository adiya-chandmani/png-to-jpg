export const metadata = {
  title: 'Contact',
  description: 'Contact the maintainer of PNG to JPG.',
};

export default function ContactPage() {
  return (
    <article className="card section page">
      <h1>Contact</h1>
      <p>For support, bug reports, or partnership questions, use the project repository issue tracker after deployment.</p>
      <form>
        <label className="label" htmlFor="name">Name</label>
        <input className="input" id="name" name="name" type="text" placeholder="Your name" />
        <label className="label" htmlFor="email" style={{ marginTop: 16 }}>Email</label>
        <input className="input" id="email" name="email" type="email" placeholder="you@example.com" />
        <label className="label" htmlFor="message" style={{ marginTop: 16 }}>Message</label>
        <textarea className="textarea" id="message" name="message" placeholder="How can we help?" />
        <p className="small">This form is currently a static placeholder until a deployment email workflow is configured.</p>
      </form>
    </article>
  );
}
