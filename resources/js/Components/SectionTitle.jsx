export default function SectionTitle({ title, subtitle, centered = false, eyebrow }) {
    return (
        <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
            <div className={`mb-3 flex items-center gap-2.5 ${centered ? 'justify-center' : ''}`}>
                <span className="h-px w-8 bg-gold-500" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-500" />
                {eyebrow && (
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-primary-600">{eyebrow}</span>
                )}
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-500/50" />
                <span className="h-px w-8 bg-gold-500/50" />
            </div>
            <h2 className="font-display text-2xl font-bold leading-tight text-primary-900 sm:text-3xl">{title}</h2>
            {subtitle && (
                <p className={`mt-3 text-sm leading-relaxed text-gray-600 sm:text-base ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
                    {subtitle}
                </p>
            )}
        </div>
    );
}
