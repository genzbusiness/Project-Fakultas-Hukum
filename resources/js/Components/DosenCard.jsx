export default function DosenCard({ name, nip, pangkat, jabatan, rumpun, email, photo }) {
    const initials = name
        ? name
              .split(' ')
              .filter((word) => word.length > 0)
              .slice(0, 2)
              .map((word) => word[0].toUpperCase())
              .join('')
        : '??';

    return (
        <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#d4a843]/30 transition-all duration-300 overflow-hidden">
            <div className="p-6">
                {/* Avatar and name */}
                <div className="flex items-center gap-4 mb-4">
                    <div className="shrink-0">
                        {photo ? (
                            <img
                                src={photo}
                                alt={name}
                                className="w-16 h-16 rounded-full object-cover border-2 border-[#991b1b]/10"
                            />
                        ) : (
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7f1d1d] to-[#991b1b] flex items-center justify-center border-2 border-[#991b1b]/10">
                                <span className="text-white font-bold text-lg">{initials}</span>
                            </div>
                        )}
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-base font-semibold text-gray-900 group-hover:text-[#991b1b] transition-colors duration-200 truncate">
                            {name}
                        </h3>
                        {nip && (
                            <p className="text-xs text-gray-400 mt-0.5">NIP: {nip}</p>
                        )}
                    </div>
                </div>

                {/* Info rows */}
                <div className="space-y-2 mb-4">
                    {pangkat && (
                        <div className="flex items-start gap-2">
                            <span className="text-xs text-gray-400 w-16 shrink-0">Pangkat</span>
                            <span className="text-xs text-gray-700">{pangkat}</span>
                        </div>
                    )}
                    {jabatan && (
                        <div className="flex items-start gap-2">
                            <span className="text-xs text-gray-400 w-16 shrink-0">Jabatan</span>
                            <span className="text-xs text-gray-700">{jabatan}</span>
                        </div>
                    )}
                    {rumpun && (
                        <div className="flex items-start gap-2">
                            <span className="text-xs text-gray-400 w-16 shrink-0">Rumpun</span>
                            <span className="text-xs text-gray-700">{rumpun}</span>
                        </div>
                    )}
                </div>

                {/* Contact row */}
                {email && (
                    <div className="pt-3 border-t border-gray-100">
                        <a
                            href={`mailto:${email}`}
                            className="inline-flex items-center gap-2 text-xs text-[#991b1b] hover:text-[#d4a843] transition-colors duration-200"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="truncate">{email}</span>
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
