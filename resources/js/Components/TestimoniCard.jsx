export default function TestimoniCard({ name, role, batch, desc, quote, photo }) {
    const initials = name
        ? name
              .split(' ')
              .filter((word) => word.length > 0)
              .slice(0, 2)
              .map((word) => word[0].toUpperCase())
              .join('')
        : '??';

    return (
        <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-primary-900/10">
            <div className="absolute right-5 top-4 select-none text-gold-500/15">
                <svg className="h-12 w-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10H0z" />
                </svg>
            </div>

            <p className="relative z-10 mb-6 flex-1 text-sm leading-relaxed text-gray-600">
                {quote ? `“${quote}”` : desc}
            </p>

            <div className="flex items-center gap-3 border-t border-gold-500/15 pt-4">
                {photo ? (
                    <img src={photo} alt={name} className="h-12 w-12 rounded-full border-2 border-gold-500/30 object-cover" />
                ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon-gradient">
                        <span className="font-display text-sm font-bold text-gold-200">{initials}</span>
                    </div>
                )}
                <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-gray-900">{name}</p>
                    <p className="truncate text-[11px] font-medium text-primary-600">{role || batch}</p>
                    {role && batch && <p className="truncate text-[10px] text-gray-500">{batch}</p>}
                </div>
            </div>
        </div>
    );
}
