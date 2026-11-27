interface BrandMarkProps {
  className?: string;
}

export default function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <span
      className={`group inline-flex items-baseline font-display font-bold tracking-tight select-none text-ink ${className}`}
      aria-label="Seimon Maiquez monogram"
    >
      <span className="text-lg leading-none">SM</span>
      <span
        className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
        aria-hidden="true"
      />
    </span>
  );
}
