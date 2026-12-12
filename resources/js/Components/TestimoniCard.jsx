export default function TestimoniCard({ name, quote, angkatan, jabatan, photo }) {
    const initials = name
        ? name
              .split(' ')
              .filter((word) => word.length > 0)
              .slice(0, 2)
              .map((word) => word[0].toUpperCase())
              .join('')
        : '??';

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 relative group hover:shadow-md transition-shadow duration-300">
            {/* Quote decoration */}
            <div className="absolute top-4 right-5 text-[#d4a843]/15 select-none pointer-events-none">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10H0z" />
                </svg>
            </div>

            {/* Quote text */}
            <blockquote className="text-sm text-gray-600 leading-relaxed mb-6 italic relative z-10">
                &ldquo;{quote}&rdquo;
            </blockquote>

            {/* Author info */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                {photo ? (
                    <img
                        src={photo}
                        alt={name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#d4a843]/20"
                    />
                ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7f1d1d] to-[#991b1b] flex items-center justify-center border-2 border-[#d4a843]/20">
                        <span className="text-white font-semibold text-sm">{initials}</span>
                    </div>
                )}
                <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        {angkatan && <span>Angkatan {angkatan}</span>}
                        {angkatan && jabatan && <span className="text-gray-300">•</span>}
                        {jabatan && <span className="truncate">{jabatan}</span>}
                    </div>
                </div>
            </div>
        </div>
    );
}
