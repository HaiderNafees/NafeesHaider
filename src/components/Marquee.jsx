const ITEMS = [
  'Frontend development',
  'React & TypeScript',
  'Web applications',
  'WordPress',
  'AI & automation',
  'Interface design',
];

function Group() {
  return (
    <div className="marquee__group" aria-hidden="true">
      {ITEMS.map((item) => (
        <span key={item}>
          {item} <b>·</b>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-label={`Focus areas: ${ITEMS.join(', ')}`}>
      <div className="marquee__track">
        <Group />
        <Group />
      </div>
    </div>
  );
}
