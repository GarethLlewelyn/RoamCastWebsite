import ScrollReveal from './ScrollReveal';

const pillars = [
  {
    icon: (
      <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M9 12h6M12 9v6" /></svg>
    ),
    number: '01',
    title: 'Zero-Infrastructure Simplicity',
    text: (
      <>Roamcast ships as a <strong>single executable</strong>. No Docker, no external databases, no MQTT broker, no configuration files. First boot launches a setup wizard. You are operational in minutes. The JAR bundles Nitrite DB, Moquette MQTT, Spring Boot, the React dashboard, and ESP32 firmware binaries. Everything runs in-process.</>
    ),
    specs: ['Single process', 'Embedded DB', 'Built-in MQTT', 'Web dashboard included'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M2 12h4l3-9 6 18 3-9h4" /></svg>
    ),
    number: '02',
    title: 'Intelligent Audio Routing',
    text: (
      <>Every active microphone is evaluated every <strong>100 milliseconds</strong>. The best source per room is selected using RMS analysis with hysteresis, and failover is automatic if a device drops. Voice agents receive a continuous, stable stream with no gaps or switching artefacts.</>
    ),
    specs: ['100ms cycle', '1.5x hysteresis threshold', 'Priority override', 'Zero-gap handoff'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="3" /><circle cx="16" cy="12" r="3" /><path d="M11 12h2" strokeDasharray="2 1" /><path d="M5 8c-2 2-2 6 0 8M19 8c2 2 2 6 0 8" opacity="0.4" /></svg>
    ),
    number: '03',
    title: 'Spatial Continuity',
    text: (
      <>When a person moves between rooms, the audio follows. Presence detection, CSI analytics, and spatial awareness ensure that the <strong>active microphone is always the right microphone</strong> — without manual intervention, re-pairing, or interruption.</>
    ),
    specs: ['Presence sensors', 'BLE tracking', 'CSI positioning', 'Holdoff timers'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><rect x="2" y="6" width="8" height="12" rx="2" /><rect x="14" y="6" width="8" height="12" rx="2" /><path d="M10 10h4M10 14h4" strokeDasharray="2 1" /></svg>
    ),
    number: '04',
    title: 'Platform Agnosticism',
    text: (
      <>Roamcast works with any voice agent, any automation platform, and any NLU pipeline. Standard <strong>WebSocket and REST interfaces</strong> mean that if your platform can consume an audio stream, it can use Roamcast. No vendor lock-in.</>
    ),
    specs: ['WebSocket bridges', 'REST API', 'Swagger docs', 'Home Assistant compatible'],
  },
];

export default function Pillars() {
  return (
    <section className="section pillars" id="pillars">
      <div className="section-inner">
        <div className="pillars-header">
          <ScrollReveal>
            <p className="section-label">Capabilities</p>
          </ScrollReveal>
          <ScrollReveal>
            <h2 className="section-title">Every mic, every room,<br />one clean stream.</h2>
          </ScrollReveal>
          <ScrollReveal>
            <p className="section-desc">Four pillars of engineering that replace months of custom development with a single executable.</p>
          </ScrollReveal>
        </div>
        <div className="pillar-grid reveal-stagger">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.number} staggerIndex={i}>
              <div className="pillar-card">
                <div className="pillar-icon">{pillar.icon}</div>
                <div className="pillar-number">{pillar.number}</div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-text">{pillar.text}</p>
                <div className="pillar-spec">
                  {pillar.specs.map((spec, j) => (
                    <span key={j}>
                      {j === 0 ? <span>{spec}</span> : <>{' · '}{spec}</>}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
