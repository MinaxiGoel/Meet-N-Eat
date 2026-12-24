import Link from "next/link";
import Logo from "../components/Logo";

export const metadata = { title: "Privacy — Meet-N-Eat" };

// Placeholder: replace with a proper privacy policy before launch (PRD action items).
export default function Privacy() {
  return (
    <main className="auth">
      <header className="site-header wrap"><Logo /><Link className="header-login" href="/">Home</Link></header>
      <article className="legal">
        <h1>Privacy</h1>
        <p className="alert">Draft placeholder. A full privacy policy is needed before launch.</p>
        <p>We store the details you give us at sign-up (name, gender, role, company, LinkedIn link, fun facts, time zone) plus your LinkedIn email and photo.</p>
        <p>The person you’re paired with each month sees your photo, name, role, company, fun things and LinkedIn link. Never your email.</p>
        <p>We send at most two emails a month. You can opt out anytime, and you can delete your account and data from Settings.</p>
        <p>We never see your LinkedIn password, never post on your behalf, and don’t keep your LinkedIn access token.</p>
        <p>We use Microsoft Clarity to see how people use the site, so we can make it easier to use. Clarity records clicks, scrolling and mouse movement, and can replay a visit. It also notes your device, browser and approximate location. Anything you type into a form is hidden from these recordings.</p>
        <p>Clarity sets cookies to link your visits. Microsoft also receives this data and may use it for its own products, including advertising, as described in the <a href="https://privacy.microsoft.com/en-us/privacystatement">Microsoft Privacy Statement</a>. Recordings are kept for 30 days and heatmaps for 9 months.</p>
        <p>To opt out, turn off cookies for this site in your browser or use a tracker blocker.</p>
      </article>
    </main>
  );
}
