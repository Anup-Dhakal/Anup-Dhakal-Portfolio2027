const projects = [
  {
    number: "01",
    category: "Concept · Product design",
    title: "Clarity in every click.",
    description:
      "A calm, data-rich dashboard concept that makes complex information easier to act on.",
    theme: "project-lilac",
    visual: "dashboard",
  },
  {
    number: "02",
    category: "Concept · Creative direction",
    title: "A space to stand out.",
    description:
      "A flexible digital home for an independent creative studio and its ever-changing work.",
    theme: "project-peach",
    visual: "studio",
  },
  {
    number: "03",
    category: "Concept · Community interface",
    title: "Made for finding your people.",
    description:
      "A friendly community experience designed to turn shared interests into real connections.",
    theme: "project-green",
    visual: "community",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Anup Dhakal, home">
          anup<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> Independent developer &amp; designer
            </p>
            <h1>
              I make the
              <br />
              internet feel
              <br />
              <span className="serif-word">more human.</span>
            </h1>
            <p className="hero-summary">
              Hey, I&apos;m Anup Dhakal. I turn thoughtful ideas into clear,
              useful digital experiences — built with care, from first sketch
              to final detail.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <span className="location-note">Based online · Working everywhere</span>
            </div>
          </div>
          <div className="hero-art" role="img" aria-label="Abstract illustration of a digital interface">
            <div className="art-topline">
              <span>DESIGN / BUILD / REPEAT</span>
              <span>2027</span>
            </div>
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun">A<span>D</span></div>
            <div className="art-caption">
              <span className="caption-mark">✳</span>
              <span>Curiosity<br />over convention.</span>
            </div>
            <div className="art-sticker">GOOD<br />THINGS<br />TAKE SHAPE</div>
            <div className="art-bottomline">
              <span>CREATIVE PRACTICE</span>
              <span>EST. ALWAYS</span>
            </div>
          </div>
          <a className="scroll-cue" href="#work">
            Scroll to explore <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A little of what I do</p>
              <h2>Selected <span className="serif-word">ideas.</span></h2>
            </div>
            <p className="section-intro">
              A few concept directions showing how I think about useful,
              expressive digital experiences.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-art ${project.theme} ${project.visual}`}>
                  <span className="project-number">{project.number} / 03</span>
                  {project.visual === "dashboard" && (
                    <div className="dashboard-window">
                      <div className="window-dots"><i /><i /><i /></div>
                      <div className="dashboard-title">Your overview <span>•••</span></div>
                      <div className="dashboard-value">$24,680 <small>↗ 12.8%</small></div>
                      <div className="chart-bars">
                        {[34, 52, 42, 69, 54, 83, 62, 92, 72].map((height, index) => (
                          <i key={index} style={{ height: `${height}%` }} />
                        ))}
                      </div>
                    </div>
                  )}
                  {project.visual === "studio" && (
                    <div className="studio-poster">
                      <span>THE NEW<br />SHAPE OF</span>
                      <strong>IDEAS</strong>
                      <i aria-hidden="true">✳</i>
                      <small>MAKE ROOM FOR MORE.</small>
                    </div>
                  )}
                  {project.visual === "community" && (
                    <div className="community-window">
                      <span className="community-kicker">find your circle</span>
                      <strong>Better<br />together.</strong>
                      <div className="avatar-row" aria-hidden="true">
                        <i>A</i><i>J</i><i>M</i><i>+</i>
                      </div>
                    </div>
                  )}
                </div>
                <div className="project-info">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="project-arrow" aria-hidden="true">↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner section-wrap">
            <div className="about-heading">
              <p className="eyebrow">A bit about me</p>
              <h2>Good work starts with <span className="serif-word">good questions.</span></h2>
            </div>
            <div className="about-copy">
              <p>
                I&apos;m a curious maker who enjoys the space where design and
                technology meet. I like getting to the heart of a problem,
                finding the simple idea inside it, and making that idea real.
              </p>
              <p>
                My approach is collaborative, detail-minded, and always
                evolving. The best results come from staying open, trying
                things, and caring about the people on the other side of the
                screen.
              </p>
              <div className="skill-list" aria-label="Areas of focus">
                <span>Web development</span>
                <span>Interface design</span>
                <span>Creative coding</span>
                <span>Digital experiences</span>
              </div>
            </div>
            <div className="about-signoff">
              <span>Curious by nature.</span>
              <span className="signoff-star" aria-hidden="true">✳</span>
              <span>Intentional by design.</span>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <p className="eyebrow"><span className="status-dot" /> Open to good ideas</p>
          <h2>Have something<br />in <span className="serif-word">mind?</span></h2>
          <p className="contact-copy">
            I&apos;m always up for a thoughtful conversation and a new challenge.
            Find me on GitHub and let&apos;s make something meaningful.
          </p>
          <a
            className="button button-dark"
            href="https://github.com/Anup-Dhakal"
            target="_blank"
            rel="noreferrer"
          >
            Say hello on GitHub <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top">anup<span>.</span></a>
        <p>Thoughtfully made, one pixel at a time.</p>
        <span>© 2027 Anup Dhakal</span>
      </footer>
    </>
  );
}
