export const metadata = {
  title: 'Terms of Use',
  description: 'Terms of use for the PNG to JPG website.',
};

export default function TermsPage() {
  return (
    <article className="card section page">
      <h1>Terms of Use</h1>
      <p>This website is provided on an as-is basis for informational and utility purposes.</p>
      <ul>
        <li>You are responsible for the files you choose to convert.</li>
        <li>You should not use this tool for unlawful, abusive, or rights-violating content.</li>
        <li>We may modify or remove the service at any time without notice.</li>
      </ul>
      <p>By using the site, you agree to these basic terms.</p>
    </article>
  );
}
