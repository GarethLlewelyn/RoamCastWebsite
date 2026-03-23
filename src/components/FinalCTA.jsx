import ScrollReveal from './ScrollReveal';

export default function FinalCTA() {
  return (
    <section className="section final-cta">
      <div className="final-cta-bg"></div>
      <div className="section-inner">
        <ScrollReveal>
          <p className="section-label">Get Started</p>
        </ScrollReveal>
        <ScrollReveal>
          <h2 className="section-title">From scattered mics<br />to unified network.</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className="section-desc">Deploy voice everywhere. One executable, one stream per room, automatic failover, and the audio follows the user between rooms.</p>
        </ScrollReveal>
        <ScrollReveal>
          <a href="#" className="btn-primary" style={{ padding: '14px 36px', fontSize: '16px' }}>
            Download the Hub
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3v8m0 0l-3-3m3 3l3-3M3 13h10" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
