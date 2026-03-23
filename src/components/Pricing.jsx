import ScrollReveal from './ScrollReveal';

const plans = [
  {
    type: 'free',
    badge: 'Open & Free',
    title: 'Device Layer',
    desc: 'The entry point. Free firmware and client software to get microphones into the ecosystem.',
    items: [
      'ESP32 device firmware',
      'Windows virtual microphone client',
      'Community support',
      'Works with any ESP32 hardware',
    ],
  },
  {
    type: 'paid',
    badge: 'Roamcast Hub',
    title: 'The Platform',
    desc: 'The intelligent network. Device management, audio aggregation, routing, dashboard, and API.',
    items: [
      'Intelligent source selection per room',
      'Automatic failover with zero-gap handoff',
      'Room-to-room spatial continuity',
      'Web dashboard and REST API',
      'WebSocket audio bridges',
      'Priority support',
    ],
  },
];

export default function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="section-inner">
        <div className="pricing-header">
          <ScrollReveal>
            <p className="section-label">Pricing</p>
          </ScrollReveal>
          <ScrollReveal>
            <h2 className="section-title">Running in minutes,<br />not months.</h2>
          </ScrollReveal>
          <ScrollReveal>
            <p className="section-desc">Building your own audio aggregation layer costs months of engineering. Roamcast replaces that entire effort.</p>
          </ScrollReveal>
        </div>

        <div className="pricing-grid reveal-stagger">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.type} staggerIndex={i}>
              <div className={`pricing-card ${plan.type}`}>
                <div className="pricing-badge">{plan.badge}</div>
                <h3 className="pricing-title">{plan.title}</h3>
                <p className="pricing-desc">{plan.desc}</p>
                <ul className="pricing-items">
                  {plan.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
