interface Props {
  className?: string;
  opacity?: number;
}

export function TrophyMark({ className = '', opacity = 1 }: Props) {
  return (
    <svg viewBox="0 0 400 620" className={className} style={{ opacity }}>
      <defs>
        <linearGradient id="markGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4a4a46" />
          <stop offset="50%" stopColor="#8c8c87" />
          <stop offset="100%" stopColor="#1c1c1a" />
        </linearGradient>
      </defs>
      <polygon points="120,600 280,600 260,570 140,570" fill="url(#markGrad)" />
      <polygon points="188,530 212,530 206,330 194,330" fill="url(#markGrad)" />
      <polygon points="200,20 300,240 235,330 165,330 100,240" fill="url(#markGrad)" />
    </svg>
  );
}