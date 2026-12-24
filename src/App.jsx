import React, { useEffect, useRef, useState } from 'react';

const Arrow = ({ diagonal = false }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="arrow-icon">
    {diagonal ? (
      <path d="M4 16 16 4M6 4h10v10" />
    ) : (
      <path d="M3 10h13m-5-5 5 5-5 5" />
    )}
  </svg>
);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu();
    };

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeMenu();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <main>
      <header className="nav shell" ref={navRef}>
        <a className="brand" href="#top" aria-label="Verge home" onClick={closeMenu}>
          <img src="/verge-logo.svg" alt="" className="brand-logo" aria-hidden="true" />
          <span className="brand-name">VERGE</span>
        </a>
        <div className="nav-right">
          <span className="nav-status">
            <i aria-hidden="true" /> COMING SOON
          </span>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
            <b aria-hidden="true">{menuOpen ? '−' : '+'}</b>
          </button>
        </div>
        {menuOpen && (
          <nav id="main-menu" className="menu-panel" aria-label="Primary navigation">
            <a href="#what" onClick={closeMenu}>
              ABOUT VERGE <Arrow diagonal />
            </a>
            <a href="#features" onClick={closeMenu}>
              WHAT'S COMING <Arrow diagonal />
            </a>
            <a href="#notify" onClick={closeMenu}>
              GET IN TOUCH <Arrow diagonal />
            </a>
          </nav>
        )}
      </header>

      <section className="hero shell" id="top">
        <div className="hero-kicker">
          <span>01 / VERGE FITNESS</span>
          <span>COMING SOON</span>
        </div>

        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">MOVE WITH VERGE</p>
            <h1>
              WE ARE
              <br />
              COMING
              <br />
              <em>SOON</em>
              <span className="accent-dot">.</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-description">
                A fitness and community platform built around movement, running events,
                activity tracking, and showing up together.
              </p>
              <a className="round-link" href="#what" aria-label="Learn about Verge">
                <Arrow />
              </a>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Verge brand mark and motion rings">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core">
              <img src="/verge-logo.svg" alt="Verge V Logo" className="hero-logo-mark" />
            </div>
            <div className="art-metric metric-top">PACE · STREAK · COMMUNITY</div>
            <div className="art-metric metric-bottom">00:00 · READY TO MOVE</div>
          </div>
        </div>
      </section>

      <section className="intro shell" id="what">
        <div className="section-index">02 / ABOUT VERGE</div>
        <div className="intro-content">
          <p className="eyebrow">THE IDEA</p>
          <h2>
            Fitness is better <span>when it brings us</span> <em>together.</em>
          </h2>
          <p className="intro-body">
            Verge is a home for everyday athletes. Whether you're lacing up for your first
            5K, chasing a new personal best, or finding a crew to train with—we're building
            a space that turns individual effort into shared momentum.
          </p>
        </div>
      </section>

      <section className="features shell" id="features">
        <div className="section-heading">
          <div className="section-index">03 / WHAT'S COMING</div>
          <p className="eyebrow">BUILT FOR MOVEMENT</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-top">
              <span>01 — EVENTS</span>
              <span className="card-metric">RUNS</span>
            </div>
            <div className="feature-copy">
              <h3>
                Runs &amp; <em>experiences.</em>
              </h3>
              <p>
                Discover local running events, group workouts, and community meetups worth
                showing up for.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-top">
              <span>02 — TRACKING</span>
              <span className="card-metric">PACE</span>
            </div>
            <div className="feature-copy">
              <h3>
                Progress <em>with purpose.</em>
              </h3>
              <p>
                Track your distance, pace, and streaks. Take on challenges and celebrate
                every milestone.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-top">
              <span>03 — COMMUNITY</span>
              <span className="card-metric">CREW</span>
            </div>
            <div className="feature-copy">
              <h3>
                Your crew. <em>Your energy.</em>
              </h3>
              <p>
                Connect with people who share your drive and keep each other moving forward.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="coming shell" id="notify">
        <div className="section-index">04 / LAUNCHING SOON</div>
        <div className="coming-content">
          <div>
            <p className="eyebrow">
              <i className="pulse-dot" aria-hidden="true" /> ALMOST THERE
            </p>
            <h2>
              STAY IN
              <br />
              THE <em>LOOP</em>
              <span className="accent-dot">.</span>
            </h2>
          </div>
          <div className="coming-aside">
            <div className="coming-rule" />
            <p>
              We're putting the finishing touches on Verge. Reach out if you'd like to
              connect, partner, or say hello before launch.
            </p>
            <a className="text-link" href="mailto:hello@verge.club">
              HELLO@VERGE.CLUB <Arrow diagonal />
            </a>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="brand footer-brand" href="#top" aria-label="Verge home">
          <img src="/verge-logo.svg" alt="" className="brand-logo" aria-hidden="true" />
          <span className="brand-name">VERGE</span>
        </a>
        <span className="footer-tag">MOVE WITH VERGE.</span>
        <span className="footer-copy">© {new Date().getFullYear()} VERGE.</span>
        <a className="back-top" href="#top">
          BACK TO TOP ↑
        </a>
      </footer>
    </main>
  );
}

export default App;
