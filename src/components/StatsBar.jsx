import ScrollReveal from './ScrollReveal';

const stats = [
  { value: '100ms', label: 'Evaluation cycle' },
  { value: 'Zero', label: 'External dependencies' },
  { value: 'Minutes', label: 'To first audio stream' },
];

export default function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="stats-inner">
        {stats.map((stat) => (
          <ScrollReveal key={stat.value} className="stat-item">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
