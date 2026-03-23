import ScrollReveal from './ScrollReveal';

const steps = [
  {
    number: '01',
    title: 'Deploy the Hub',
    text: 'Run a single executable. The setup wizard walks you through initial configuration. The web dashboard, MQTT broker, database, and API are all running in one process.',
  },
  {
    number: '02',
    title: 'Connect Your Nodes',
    text: 'Flash the free firmware to any ESP32 device and point it at the Hub. Devices are discovered automatically. Assign them to rooms from the dashboard.',
  },
  {
    number: '03',
    title: 'Audio Follows',
    text: 'Each room exposes one clean audio stream via WebSocket. The Hub handles source selection, failover, and room-to-room handoff. Your voice agent sees a single, stable feed.',
  },
];

export default function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="section-inner">
        <ScrollReveal>
          <p className="section-label">How It Works</p>
        </ScrollReveal>
        <ScrollReveal>
          <h2 className="section-title">Three steps to unified audio.</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className="section-desc">No infrastructure to provision. No services to orchestrate. No configuration to write.</p>
        </ScrollReveal>

        <div className="how-it-works-grid reveal-stagger">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} staggerIndex={i}>
              <div className="step-card">
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-text">{step.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
