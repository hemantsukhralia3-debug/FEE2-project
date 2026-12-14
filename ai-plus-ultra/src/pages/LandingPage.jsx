import { useEffect } from 'react';

function Brand({ dark = false }) {
  return (
    <a className={`site-brand ${dark ? 'site-brand-dark' : ''}`} href="/" aria-label="DEKU.ai home">
      <span className="site-brand-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <path d="M8 6.5h12.2c8.1 0 13.3 5 13.3 13.5s-5.2 13.5-13.3 13.5H8V6.5Z" stroke="currentColor" strokeWidth="3.1" strokeLinejoin="round" />
          <path d="M8.5 13.2h9.2c4.1 0 6.8 2.4 6.8 6.8s-2.7 6.8-6.8 6.8H8.5" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" />
          <path d="m18 13.5 5.2 6.5-5.2 6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>DEKU<span className="brand-dot">.ai</span></span>
    </a>
  );
}

function ArrowUpRight() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function FeatureIcon({ type }) {
  const shapes = {
    stream: <><path d="M4 12h3l2.2-6 4.1 12 2.2-6H20" /></>,
    modes: <><path d="M12 3 4.5 7.2 12 11.5l7.5-4.3L12 3Z" /><path d="m4.5 12 7.5 4.3 7.5-4.3M4.5 16.5 12 21l7.5-4.5" /></>,
    memory: <><path d="M9 4.5a3 3 0 0 0-5 2.2 3.1 3.1 0 0 0 .3 6.1 3 3 0 0 0 4.7 3.7v-12Z" /><path d="M15 4.5a3 3 0 0 1 5 2.2 3.1 3.1 0 0 1-.3 6.1 3 3 0 0 1-4.7 3.7v-12ZM9 9h-2m2 4h-2m8-4h2m-2 4h2M9 18a3 3 0 0 0 6 0" /></>,
    code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    theme: <><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.7 8.7 0 1 0 20.5 14.2Z" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[type]}</svg>;
}

export default function LandingPage() {
  useEffect(() => {
    document.title = 'DEKU.ai — Think clearly. Make things happen.';
    document.documentElement.dataset.theme = 'dark';
  }, []);

  return (
    <div className="site-shell">
      <header className="site-nav-wrap">
        <nav className="site-nav site-container" aria-label="Main navigation">
          <Brand />
          <div className="site-nav-links">
            <a href="#features">Features</a>
            <a href="#modes">Modes</a>
            <a href="/docs">Documentation</a>
          </div>
          <a className="site-nav-cta" href="/app">Open workspace <ArrowUpRight /></a>
        </nav>
      </header>

      <main>
        <section className="site-hero site-container">
          <div className="hero-copy">
            <div className="site-overline"><span className="overline-pulse" /> YOUR SPACE TO THINK BIGGER</div>
            <h1>Make room for<br /><span>the next idea.</span></h1>
            <p className="hero-description">A focused AI workspace for the questions you’re exploring, the things you’re creating, and the problems you’re ready to solve.</p>
            <div className="hero-actions">
              <a className="site-button site-button-primary" href="/app">Start a conversation <ArrowUpRight /></a>
              <a className="site-button site-button-quiet" href="/docs">Read the docs <span>↗</span></a>
            </div>
            <div className="hero-note"><span className="hero-note-icon">✳</span> Powered by Gemini · Your chats stay in this browser</div>
          </div>

          <div className="hero-visual" aria-label="Illustration of a DEKU.ai conversation">
            <div className="visual-glow" />
            <div className="visual-window">
              <div className="visual-topbar">
                <div className="visual-dots"><i /><i /><i /></div>
                <div className="visual-window-label"><span className="mini-brand-mark">D</span> DEKU workspace</div>
                <span className="visual-status"><i /> LIVE</span>
              </div>
              <div className="visual-chat">
                <div className="visual-date">A NEW THREAD · JUST NOW</div>
                <div className="visual-user-message">I have an idea for a small app. Help me shape it.</div>
                <div className="visual-assistant-row">
                  <span className="visual-assistant-mark">D</span>
                  <div className="visual-answer">
                    <strong>Let’s give it a good shape.</strong>
                    <p>Start with the problem you want to make easier. We can turn that into a clear first version, one step at a time.</p>
                    <div className="visual-answer-meta"><span>GENERAL MODE</span><span>STREAMING RESPONSE <i /></span></div>
                  </div>
                </div>
                <div className="visual-prompt"><span>Ask DEKU anything...</span><span className="visual-send">↑</span></div>
              </div>
            </div>
            <div className="floating-chip chip-one"><span className="chip-spark">✳</span> Ideas to action</div>
            <div className="floating-chip chip-two"><span className="chip-dot" /> Three focused modes</div>
            <div className="visual-caption">A quieter interface. More room for your thinking.</div>
          </div>
        </section>

        <section className="site-proof site-container">
          <div><span className="proof-number">01</span><span>Ask without overthinking</span></div>
          <div><span className="proof-number">02</span><span>Explore in your own flow</span></div>
          <div><span className="proof-number">03</span><span>Keep your work close</span></div>
        </section>

        <section className="site-section site-container" id="features">
          <div className="section-heading">
            <p className="site-overline">MADE FOR THE WAY IDEAS HAPPEN</p>
            <h2>Everything you need.<br /><span>Nothing in your way.</span></h2>
            <p>DEKU brings useful AI capabilities into one uncluttered workspace, so you can stay with the work instead of managing the interface.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card feature-card-large">
              <div className="feature-icon"><FeatureIcon type="stream" /></div>
              <span className="feature-index">01 / CONVERSATION</span>
              <h3>Think out loud.</h3>
              <p>Responses stream as they’re generated, making it easier to follow the thought and steer the conversation as it develops.</p>
              <div className="feature-visual-stream"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><FeatureIcon type="modes" /></div>
              <span className="feature-index">02 / PERSONAS</span>
              <h3>Meet the moment.</h3>
              <p>Move between General, Creative Writing and Coding modes, each tuned for a different kind of task.</p>
              <div className="feature-tags"><span>General</span><span>Creative</span><span>Coding</span></div>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><FeatureIcon type="memory" /></div>
              <span className="feature-index">03 / CONTEXT</span>
              <h3>Keep the useful bits.</h3>
              <p>Save personal context in editable browser-local memory. DEKU can include it when it sends your next prompt.</p>
              <div className="memory-preview"><span className="memory-preview-dot" /><span>“I prefer clear, practical examples.”</span><i>Saved locally</i></div>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><FeatureIcon type="code" /></div>
              <span className="feature-index">04 / FORMATTING</span>
              <h3>Readable by design.</h3>
              <p>Work with formatted Markdown, tables and code blocks, with quick copy and regenerate actions.</p>
              <div className="code-preview"><span>PYTHON</span><code><b>def</b> make_idea(real):<br />&nbsp;&nbsp;<em>return</em> real + <i>“work”</i></code></div>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><FeatureIcon type="search" /></div>
              <span className="feature-index">05 / BUILT-IN TOOLS</span>
              <h3>Bring facts into view.</h3>
              <p>In General mode, Gemini can use weather data and Wikipedia search tools when relevant to your question.</p>
              <div className="tool-preview"><span>WEATHER</span><span>WIKIPEDIA</span><span className="tool-preview-live">AVAILABLE TO GENERAL MODE</span></div>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><FeatureIcon type="theme" /></div>
              <span className="feature-index">06 / YOUR WORKSPACE</span>
              <h3>Make it feel right.</h3>
              <p>Choose a dark or light theme, search previous chats, and stop or regenerate a response when needed.</p>
              <div className="theme-preview"><span className="theme-swatch theme-swatch-dark" /><span className="theme-swatch theme-swatch-light" /><span>Dark / Light</span></div>
            </article>
          </div>
        </section>

        <section className="modes-section" id="modes">
          <div className="site-container modes-layout">
            <div className="modes-intro">
              <p className="site-overline">THREE WAYS TO GET STARTED</p>
              <h2>One assistant.<br /><span>Different mindsets.</span></h2>
              <p>Choose a mode when you start writing. You can switch modes before sending your next message.</p>
              <a className="text-link" href="/app">Try the workspace <ArrowUpRight /></a>
            </div>
            <div className="mode-list">
              <article className="mode-item"><span className="mode-symbol">01</span><div><h3>General</h3><p>Everyday questions, explanations and practical help. Can call the weather and Wikipedia tools when useful.</p></div><span className="mode-arrow">↗</span></article>
              <article className="mode-item"><span className="mode-symbol">02</span><div><h3>Creative Writing</h3><p>Story ideas, imagery, voice, drafts and imaginative exploration.</p></div><span className="mode-arrow">↗</span></article>
              <article className="mode-item"><span className="mode-symbol">03</span><div><h3>Coding</h3><p>Code, debugging help, software explanations and technical problem-solving.</p></div><span className="mode-arrow">↗</span></article>
            </div>
          </div>
        </section>

        <section className="site-privacy site-container">
          <div className="privacy-mark"><FeatureIcon type="memory" /></div>
          <div><p className="site-overline">A NOTE ON YOUR DATA</p><h2>Your browser. Your conversations.</h2><p>Chat history and editable memory are saved in this browser’s local storage. The supplied backend does not include user accounts or cloud chat sync. Your prompts are sent to the configured DEKU backend, which uses Gemini to generate responses.</p><a href="/docs#privacy" className="text-link">Read the data and privacy notes <ArrowUpRight /></a></div>
        </section>

        <section className="site-final-cta site-container">
          <div className="final-cta-mark"><Brand /></div>
          <p className="site-overline">START WITH WHAT’S ON YOUR MIND</p>
          <h2>Your next good question<br /><span>starts here.</span></h2>
          <a className="site-button site-button-primary" href="/app">Open DEKU.ai <ArrowUpRight /></a>
          <span className="final-cta-foot">Free to run locally · Requires your Gemini API key</span>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-inner"><Brand /><span>© {new Date().getFullYear()} DEKU.ai. Built for curious minds.</span><div><a href="/docs">Documentation</a><a href="/app">Workspace</a><a href="#features">Features</a></div></div>
      </footer>
    </div>
  );
}
