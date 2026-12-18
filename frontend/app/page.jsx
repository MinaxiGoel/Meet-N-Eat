import Link from "next/link";
import { redirect } from "next/navigation";
import HeroArt from "./components/HeroArt";
import Logo from "./components/Logo";
import Plate from "./components/Plate";
import { ConnectShot, RevealShot, SignupShot } from "./components/PhoneShots";
import { currentMemberId } from "@/lib/session";

const WHY = [
  ["More than a LinkedIn connection", "After one real conversation, they’re a ping away, even years later. A warm contact, not a cold one."],
  ["The person behind the profile", "The musician, the runner, the one who builds things just for fun. The side LinkedIn never shows."],
  ["Both of you share, both of you learn", "Not mentoring and not a sales pitch. Ideas, books and cultures, swapped both ways."],
  ["Anyone, anywhere", "Someone in another country, another field or another generation. The pairing is done for you, so it’s easy even for introverts."],
];

const TRUST = [
  ["in", "Sign in with LinkedIn", "Real people with real work profiles. One account each.", true],
  ["⏸", "At your pace", "Take a break, pause or leave anytime, in one tap."],
  ["@", "Your email stays private", "The person you’re paired with sees your name, role and LinkedIn. Never your email."],
  ["!", "Report a concern", "Anything that feels off can be reported, and we remove people who don’t keep it professional."],
];

const COMPARE = [
  ["Dating apps", "You swipe through profiles", "A date"],
  ["LinkedIn", "You send requests", "Mostly cold connections"],
  ["Mentoring sites", "The mentee picks a mentor", "One-way guidance"],
];

export default async function Landing() {
  if (await currentMemberId()) redirect("/app");

  return (
    <main className="landing">
      <header className="site-header wrap">
        <Logo />
        <Link className="header-login" href="/login">Log in</Link>
      </header>

      <section className="hero">
        <HeroArt />
        <div className="hero-copy">
          <h1>Your next good conversation is <i>behind the plate.</i></h1>
          <p className="hero-lede">
            Each month we pair you with one professional, somewhere in the world, for a relaxed 30-minute video call.
            No swiping, no pitching.
          </p>
          <div className="hero-actions">
            <Link className="plate-button" href="/register" aria-label="Register for Meet-N-Eat">
              <Plate label="Register" />
            </Link>
            <p className="login-line">Already signed up? <Link href="/login">Log in</Link></p>
          </div>
          <p className="hero-facts">LinkedIn sign-in · 2 emails a month · Opt out anytime</p>
        </div>
      </section>

      <section className="why wrap">
        <h2 className="section-title">One new person a month. <i>No swiping, no pitching.</i></h2>
        <div className="why-grid">
          {WHY.map(([title, text]) => (
            <div className="why-card" key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section className="how" id="how-it-works">
        <div className="wrap">
          <h2 className="section-title">Three small steps to a <i>good conversation.</i></h2>
          <ol className="steps">
            <li className="step"><span className="step-num">01</span><h3>Join with LinkedIn</h3><SignupShot /></li>
            <li className="step"><span className="step-num">02</span><h3>Meet your connect</h3><RevealShot /></li>
            <li className="step"><span className="step-num">03</span><h3>Say hi, pick a time</h3><ConnectShot /></li>
          </ol>
          <p className="how-note">
            You won’t see a list of people, and nobody sees you. Once a month you get one person’s details.
            Busy that month? Politely say so, or take a break in one tap.
          </p>
        </div>
      </section>

      <section className="trust wrap">
        <h2 className="section-title">Friendly, professional <i>and safe.</i></h2>
        <ul className="trust-list">
          {TRUST.map(([icon, title, text, linkedin]) => (
            <li key={title}>
              <span className={`trust-icon${linkedin ? " linkedin-in" : ""}`} aria-hidden="true">{icon}</span>
              <span><strong>{title}</strong><small>{text}</small></span>
            </li>
          ))}
        </ul>
        <p className="not-dating">For curious professionals who want to meet someone new and keep in touch.</p>
      </section>

      <section className="compare wrap">
        <h2 className="section-title">How it’s <i>different</i></h2>
        <div className="compare-table" role="table" aria-label="How Meet-N-Eat compares">
          <div className="compare-row compare-head" role="row">
            <span role="columnheader" /><span role="columnheader">Who chooses</span><span role="columnheader">What you get</span>
          </div>
          {COMPARE.map(([name, who, what]) => (
            <div className="compare-row" role="row" key={name}>
              <span role="rowheader">{name}</span><span role="cell">{who}</span><span role="cell">{what}</span>
            </div>
          ))}
          <div className="compare-row compare-us" role="row">
            <span role="rowheader">Meet-N-Eat</span>
            <span role="cell">Nobody: you’re paired once a month</span>
            <span role="cell">A two-way chat and a warm contact</span>
          </div>
        </div>
      </section>

      <section className="emails wrap">
        <h2 className="section-title">Two emails a month. <i>No spam.</i></h2>
        <div className="email-cards">
          <div className="email-card">
            <span className="email-when">From the 3rd</span>
            <p>A quick check-in. Do nothing to stay in, or take a break, pause or opt out in one tap.</p>
          </div>
          <div className="email-card">
            <span className="email-when">From the 10th</span>
            <p>Your connect’s details, ready for a hello on LinkedIn.</p>
          </div>
        </div>
      </section>

      <footer className="site-footer wrap">
        <Logo small />
        <span>One new person a month, at your pace.</span>
        <nav><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
      </footer>
    </main>
  );
}
