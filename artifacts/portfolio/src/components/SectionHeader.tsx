interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-muted text-sm sm:text-base max-w-2xl mt-2.5 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
