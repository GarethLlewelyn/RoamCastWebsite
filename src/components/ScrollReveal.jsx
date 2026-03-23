import { useInView } from 'react-intersection-observer';

export default function ScrollReveal({ children, staggerIndex, className = '' }) {
  const { ref, inView } = useInView({
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
    triggerOnce: true,
  });

  const classes = `reveal${inView ? ' visible' : ''}${className ? ` ${className}` : ''}`;
  const style = staggerIndex !== undefined ? { '--i': staggerIndex } : undefined;

  return (
    <div ref={ref} className={classes} style={style}>
      {children}
    </div>
  );
}
