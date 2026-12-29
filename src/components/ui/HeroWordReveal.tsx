interface HeroWordRevealProps {
  line1: string;
  line2: string;
}

export function HeroWordReveal({ line1, line2 }: HeroWordRevealProps) {
  const words1 = line1.split(" ");
  const words2 = line2.split(" ");

  return (
    <h1 className="mx-auto mt-8 max-w-3xl text-[40px] leading-[1.08] font-medium tracking-[-0.035em] text-white sm:text-[56px] lg:text-[64px]">
      <span className="block">
        {words1.map((word, idx) => (
          <span
            key={`l1-${idx}`}
            className="animate-word-reveal mr-[0.26em] last:mr-0"
            style={{ animationDelay: `${120 + idx * 95}ms` }}
          >
            {word}
          </span>
        ))}
      </span>
      <span className="block text-white/80">
        {words2.map((word, idx) => (
          <span
            key={`l2-${idx}`}
            className="animate-word-reveal mr-[0.26em] last:mr-0"
            style={{
              animationDelay: `${120 + (words1.length + idx) * 95}ms`,
            }}
          >
            {word}
          </span>
        ))}
      </span>
    </h1>
  );
}
