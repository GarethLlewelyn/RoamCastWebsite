import ScrollReveal from './ScrollReveal';

const products = [
  {
    name: <>Roamcast <span>Hub</span></>,
    desc: 'The core server software. Device management, audio aggregation, intelligent routing, web dashboard, and REST API.',
    tag: 'Paid',
    tagClass: 'tag-paid',
  },
  {
    name: <>Roamcast <span>Node</span></>,
    desc: 'An individual ESP32 microphone device running Roamcast firmware. Your audio capture endpoints.',
    tag: 'Free firmware',
    tagClass: 'tag-free',
  },
  {
    name: <>Roamcast <span>Dashboard</span></>,
    desc: 'The built-in web management interface. Configure rooms, monitor devices, tune audio routing.',
    tag: 'Included with Hub',
    tagClass: 'tag-paid',
  },
  {
    name: <>Roamcast <span>API</span></>,
    desc: 'REST and WebSocket interfaces for third-party integrations. Swagger documented.',
    tag: 'Included with Hub',
    tagClass: 'tag-paid',
  },
  {
    name: <>Roamcast <span>Virtual Mic</span></>,
    desc: 'Windows virtual microphone client. Makes a Roamcast room stream appear as a local audio device.',
    tag: 'Free',
    tagClass: 'tag-free',
  },
  {
    name: <>Roamcast <span>Firmware</span></>,
    desc: 'ESP32 device firmware. Flash to any compatible board and connect to your Hub.',
    tag: 'Free & open',
    tagClass: 'tag-free',
  },
];

export default function ProductFamily() {
  return (
    <section className="section" id="products">
      <div className="section-inner">
        <ScrollReveal>
          <p className="section-label">Product Family</p>
        </ScrollReveal>
        <ScrollReveal>
          <h2 className="section-title">The Roamcast ecosystem.</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className="section-desc">A coherent set of components — from device firmware to platform API.</p>
        </ScrollReveal>

        <div className="products-grid reveal-stagger">
          {products.map((product, i) => (
            <ScrollReveal key={i} staggerIndex={i}>
              <div className="product-item">
                <div className="product-name">{product.name}</div>
                <p className="product-desc">{product.desc}</p>
                <span className={`product-tag ${product.tagClass}`}>{product.tag}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
