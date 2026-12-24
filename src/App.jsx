import { useEffect, useRef, useState } from 'react';

const Arrow = ({ diagonal = false }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="arrow-icon">
    {diagonal
      ? <path d="M4 16 16 4M6 4h10v10" />
      : <path d="M3 10h13m-5-5 5 5-5 5" />}
  </svg>
);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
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
      <div className="grain" aria-hidden="true" />
      <header className="nav shell" ref={navRef}>
        <a className="brand" href="#top" aria-label="Verge home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">V<span>.</span></span>
          <span className="brand-name">VERGE</span>
        </a>
        <div className="nav-right">
          <span className="nav-status"><i aria-hidden="true" /> SOMETHING IS MOVING</span>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span><b aria-hidden="true">{menuOpen ? '−' : '+'}</b>
          </button>
        </div>
        {menuOpen && (
          <nav id="main-menu" className="menu-panel" aria-label="Primary navigation">
            <a href="#what" onClick={closeMenu}>THE IDEA <Arrow diagonal /></a>
            <a href="#features" onClick={closeMenu}>WHAT'S COMING <Arrow diagonal /></a>
            <a href="#notify" onClick={closeMenu}>STAY IN THE LOOP <Arrow diagonal /></a>
          </nav>
        )}
      </header>

      <section className="hero shell" id="top">
        <div className="hero-kicker"><span>01 / A NEW CHAPTER IN MOVEMENT</span><span>BUILT FOR THE EVERYDAY ATHLETE</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">YOUR PEOPLE. YOUR PACE. YOUR VERGE.</p>
            <h1>MAKE<br /><em>YOUR</em> MOVE<span className="lime-dot">.</span></h1>
            <div className="hero-bottom">
              <p className="hero-description">A space to move more, find your people<br className="desktop-break" /> and make every effort count.</p>
              <a className="round-link" href="#what" aria-label="Discover Verge"><Arrow /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract motion graphic">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-orbit orbit-three" />
            <div className="art-core"><span>V</span></div>
            <div className="art-label label-top">MOVE / CONNECT / REPEAT</div>
            <div className="art-label label-bottom">EST. FOR WHAT'S NEXT</div>
            <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
          </div>
        </div>
        <div className="hero-foot">
          <span>SCROLL TO EXPLORE <b>↓</b></span>
          <span className="hero-foot-center">THE NEXT CHAPTER STARTS HERE</span>
          <span>INDIA&nbsp; · &nbsp;EVERYWHERE</span>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {Array.from({ length: 4 }).map((_, i) => <span key={i}>MOVE WITH PURPOSE <b>✳</b> FIND YOUR PEOPLE <b>✳</b> SHOW UP AGAIN <b>✳</b></span>)}
        </div>
      </div>

      <section className="intro shell" id="what">
        <div className="section-index">02 / THE VERGE IDEA</div>
        <div className="intro-content">
          <p className="eyebrow">MORE THAN THE MILES</p>
          <h2>Fitness is better<br /> <span>when it brings us</span> <em>together.</em></h2>
          <div className="intro-lower">
            <p>Verge is built around a simple thought: movement should connect us. From the first step to the finish line, we're creating a home for people who want to get out, get better and do it together.</p>
            <div className="intro-stamp"><span>MOVE</span><b>WITH</b><span>VERGE</span></div>
          </div>
        </div>
      </section>

      <section className="features shell" id="features">
        <div className="section-heading">
          <div className="section-index">03 / WHAT'S TAKING SHAPE</div>
          <p className="eyebrow">A COMMUNITY IN MOTION</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card feature-large">
            <div className="feature-top"><span>01 — GET OUT THERE</span><span>↗</span></div>
            <div className="feature-visual visual-events"><div className="sun-disc" /><div className="track-line" /><span className="visual-word">GO<br />OUT.</span><span className="visual-note">THE CITY IS YOUR PLAYGROUND</span></div>
            <div className="feature-copy"><h3>Events that<br /><em>move you.</em></h3><p>Discover runs, workouts and experiences that turn showing up into something worth looking forward to.</p></div>
          </article>
          <article className="feature-card">
            <div className="feature-top"><span>02 — KEEP YOUR PACE</span><span>↗</span></div>
            <div className="feature-visual visual-challenge"><div className="challenge-ring"><span>01</span></div><span className="challenge-caption">ONE STEP AT A TIME</span></div>
            <div className="feature-copy"><h3>Progress<br /><em>with purpose.</em></h3><p>Set goals, take on challenges and celebrate the small wins that add up.</p></div>
          </article>
          <article className="feature-card">
            <div className="feature-top"><span>03 — FIND YOUR PEOPLE</span><span>↗</span></div>
            <div className="feature-visual visual-community"><div className="community-orb orb-a">V</div><div className="community-orb orb-b">+</div><div className="community-orb orb-c">↗</div><span className="community-caption">BETTER, TOGETHER.</span></div>
            <div className="feature-copy"><h3>Your crew.<br /><em>Your energy.</em></h3><p>Meet people who share your drive, celebrate each other and keep the momentum going.</p></div>
          </article>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-inner shell">
          <p className="eyebrow">04 / THE WAY WE SEE IT</p>
          <h2>DON'T WAIT<br />FOR <span>THE MOMENT.</span><br /><em>MAKE IT MOVE.</em></h2>
          <div className="manifesto-bottom"><span>SMALL STEPS. BIG ENERGY.</span><span>THIS IS VERGE <b>↗</b></span></div>
        </div>
      </section>

      <section className="coming shell" id="notify">
        <div className="section-index">05 / ALMOST THERE</div>
        <div className="coming-content">
          <div>
            <p className="eyebrow"><i className="pulse-dot" /> SOMETHING GOOD IS ON THE WAY</p>
            <h2>WE'RE<br /><em>GETTING</em><br />READY<span className="lime-dot">.</span></h2>
          </div>
          <div className="coming-aside">
            <div className="coming-rule" />
            <p>Verge is getting ready to bring movement and community a little closer. The next chapter is nearly here.</p>
            <span className="coming-label">LAUNCHING SOON</span>
            <a className="text-link" href="mailto:hello@verge.club">SAY HELLO <Arrow diagonal /></a>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">V<span>.</span></span><span className="brand-name">VERGE</span></a>
        <span className="footer-tag">MOVE WITH VERGE.</span>
        <span className="footer-copy">© {new Date().getFullYear()} VERGE. ALL RIGHTS RESERVED.</span>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

export default App;
