import { getInitials } from '../utils/initials';

export default function DosenCard({ name, nip, pangkat, jabatan, rumpun, departemen, email, photo, fungsional }) {
    const initials = getInitials(name);
    const cleanFungsional = fungsional ? fungsional.replace(/,\s*\(\d+\)/g, '').trim() : '';

    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-primary-900/10">
            <div className="h-1 w-full bg-gold-gradient opacity-70 transition-opacity group-hover:opacity-100" />
            <div className="flex flex-1 flex-col p-5">
                <div className="mb-4 flex items-start gap-3.5">
                    <div className="shrink-0">
                        {photo ? (
                            <img
                                src={photo}
                                alt={name}
                                className="h-16 w-16 rounded-2xl border-2 border-gold-500/30 object-cover"
                                loading="lazy"
                            />
                        ) : (
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-500/30 bg-maroon-gradient">
                                <span className="font-display text-lg font-bold text-gold-200">{initials}</span>
                            </div>
                        )}
                    </div>
                    <div className="min-w-0 flex-1">
                        <h3 className="text-[15px] font-bold leading-snug text-gray-900 transition-colors group-hover:text-primary-700">
                            {name}
                        </h3>
                        {nip && <p className="mt-1 text-[10px] font-medium tracking-wide text-gray-500">NIP: {nip}</p>}
                        {jabatan && (
                            <span className="mt-1.5 inline-block rounded-full bg-gold-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary-700">
                                {jabatan}
                            </span>
                        )}
                    </div>
                </div>

                <div className="space-y-2 border-t border-gold-500/15 pt-3 text-xs">
                    {cleanFungsional && (
                        <div className="flex items-start gap-2">
                            <span className="w-20 shrink-0 text-[10px] font-bold uppercase tracking-wider text-gray-500">Fungsional</span>
                            <span className="text-gray-700">{cleanFungsional}</span>
                        </div>
                    )}
                    {pangkat && (
                        <div className="flex items-start gap-2">
                            <span className="w-20 shrink-0 text-[10px] font-bold uppercase tracking-wider text-gray-500">Pangkat</span>
                            <span className="text-gray-700">{pangkat}</span>
                        </div>
                    )}
                    {rumpun && (
                        <div className="flex items-start gap-2">
                            <span className="w-20 shrink-0 text-[10px] font-bold uppercase tracking-wider text-gray-500">Bidang</span>
                            <span className="text-gray-700">{rumpun}</span>
                        </div>
                    )}
                    {departemen && (
                        <div className="flex items-start gap-2">
                            <span className="w-20 shrink-0 text-[10px] font-bold uppercase tracking-wider text-gray-500">Departemen</span>
                            <span className="font-semibold text-primary-700">{departemen}</span>
                        </div>
                    )}
                </div>

                {email && (
                    <div className="mt-4 border-t border-gold-500/15 pt-3">
                        <a
                            href={`mailto:${email}`}
                            className="inline-flex items-center gap-2 text-[11px] font-semibold text-primary-700 transition-colors hover:text-gold-700"
                        >
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
