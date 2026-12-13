export default function DownloadCard({ title, description, fileSize, fileType = 'PDF', downloadUrl }) {
    const fileTypeColors = {
        PDF: 'bg-primary-700 text-gold-200',
        DOC: 'bg-primary-600 text-white',
        DOCX: 'bg-primary-600 text-white',
        XLS: 'bg-gold-700 text-white',
        XLSX: 'bg-gold-700 text-white',
        PPT: 'bg-gold-700 text-white',
        PPTX: 'bg-gold-700 text-white',
    };

    const colorClass = fileTypeColors[fileType.toUpperCase()] || 'bg-primary-700 text-gold-200';

    return (
        <div className="group rounded-2xl border border-gold-500/20 bg-white p-5 shadow-sm transition-all duration-300 hover:border-gold-500/50 hover:shadow-lg hover:shadow-primary-900/10">
            <div className="flex items-start gap-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colorClass}`}>
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 3v5a1 1 0 001 1h5" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 13h6m-6 4h4" />
                    </svg>
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="mb-1 text-sm font-bold leading-snug text-gray-900 transition-colors group-hover:text-primary-700">{title}</h3>
                    {description && <p className="mb-2 line-clamp-2 text-xs leading-relaxed text-gray-500">{description}</p>}
                    <div className="flex items-center gap-3 text-[10px] text-gray-500">
                        <span className={`rounded px-1.5 py-0.5 font-bold uppercase ${colorClass}`}>{fileType}</span>
                        {fileSize && <span>{fileSize}</span>}
                    </div>
                </div>

                <a
                    href={downloadUrl || '#'}
                    target={downloadUrl && downloadUrl !== '#' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-700 text-gold-200 transition-all hover:bg-gold-500 hover:text-primary-900"
                    aria-label={`Unduh ${title}`}
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                </a>
            </div>
        </div>
    );
}
