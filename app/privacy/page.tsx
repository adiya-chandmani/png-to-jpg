export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for the PNG to JPG website.',
};

export default function PrivacyPage() {
  return (
    <article className="card section page">
      <h1>Privacy Policy</h1>
      <p>This site is designed to process image conversions locally in your browser.</p>
      <ul>
        <li>We do not require account creation.</li>
        <li>We do not intentionally upload your PNG images to a server for conversion.</li>
        <li>Basic analytics may be added later to understand aggregate traffic and improve the site.</li>
      </ul>
      <p>If analytics or advertising are added in the future, this policy should be updated before deployment.</p>
    </article>
  );
}
