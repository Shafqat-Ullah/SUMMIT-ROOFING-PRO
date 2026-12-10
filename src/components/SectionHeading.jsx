export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}) {
  const alignClasses =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4 ${
            dark
              ? 'bg-[#FFD500] text-[#111111]'
              : 'bg-[#111111] text-[#FFD500]'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-current" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] ${
          dark ? 'text-white' : 'text-[#111111]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-neutral-300' : 'text-neutral-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
