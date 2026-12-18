interface MarqueeTickerProps {
  items?: string[];
  variant?: 'mustard' | 'ink' | 'tomato';
}

const DEFAULT_ITEMS = [
  'NEW DROP 09',
  'LIMITED RUN',
  'BRAND NEW',
  'NO RESTOCKS',
  'SHIPPING PAN-INDIA',
  'HEAVYWEIGHT CUTS',
];

export function MarqueeTicker({
  items = DEFAULT_ITEMS,
  variant = 'mustard',
}: MarqueeTickerProps) {
  const bgClass =
    variant === 'ink'
      ? 'bg-ink text-bone'
      : variant === 'tomato'
      ? 'bg-tomato text-ink'
      : 'bg-mustard text-ink';

  const track = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`${bgClass} border-y-2 border-ink overflow-hidden py-2.5 select-none`}
      aria-label="Store highlights"
    >
      <div className="flex w-max animate-marquee">
        {track.map((text, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="font-mono text-xs sm:text-sm font-bold tracking-widest uppercase px-4">
              {text}
            </span>
            <span className="font-mono text-xs font-bold" aria-hidden="true">
              /
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
