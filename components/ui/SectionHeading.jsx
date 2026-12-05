"use client";

/**
 * Editorial section header with index, category label, and oversized typography.
 * 
 * @param {string} number - e.g. "01", "02"
 * @param {string} label - Small uppercase category label
 * @param {string} title - Main section headline
 * @param {string} description - Optional descriptive subtitle
 * @param {string} className - Additional CSS classes
 */
export default function SectionHeading({
  number,
  label,
  title,
  description,
  className = "",
}) {
  return (
    <div className={`mb-16 md:mb-24 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        {number && (
          <span className="font-mono text-xs text-accent font-semibold tracking-wider">
            [{number}]
          </span>
        )}
        {label && (
          <span className="font-mono text-xs uppercase tracking-widest text-secondary">
            {label}
          </span>
        )}
        <div className="h-[1px] flex-1 bg-border max-w-[120px]" />
      </div>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary uppercase leading-[1.08] max-w-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
