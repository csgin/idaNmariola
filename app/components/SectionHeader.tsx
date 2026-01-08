interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeader({ 
  title, 
  subtitle, 
  description, 
  centered = true 
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <p className="text-primary/60 font-medium text-sm uppercase tracking-widest mb-3">
          {subtitle}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl font-light text-primary mb-6 tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-neutral-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
