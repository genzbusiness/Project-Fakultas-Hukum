export default function DownloadCard({ title, description, fileSize, fileType = 'PDF', downloadUrl }) {
    const fileTypeColors = {
        PDF: 'bg-red-100 text-red-700',
        DOC: 'bg-blue-100 text-blue-700',
        DOCX: 'bg-blue-100 text-blue-700',
        XLS: 'bg-green-100 text-green-700',
        XLSX: 'bg-green-100 text-green-700',
        PPT: 'bg-orange-100 text-orange-700',
        PPTX: 'bg-orange-100 text-orange-700',
    };

    const colorClass = fileTypeColors[fileType.toUpperCase()] || 'bg-gray-100 text-gray-700';

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-5">
            <div className="flex items-start gap-4">
                {/* File icon */}
                <div className={`shrink-0 w-12 h-12 rounded-lg ${colorClass} flex items-center justify-center`}>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 3v5a1 1 0 001 1h5" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 13h6m-6 4h4" />
                    </svg>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 mb-1 truncate">{title}</h3>
                    {description && (
                        <p className="text-xs text-gray-500 mb-2 line-clamp-2">{description}</p>
                    )}
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${colorClass}`}>
                            {fileType}
                        </span>
                        {fileSize && <span>{fileSize}</span>}
                    </div>
                </div>

                {/* Download button */}
                <a
                    href={downloadUrl || '#'}
                    download
                    className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#991b1b] text-white hover:bg-[#7f1d1d] transition-colors duration-200"
                    aria-label={`Unduh ${title}`}
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                </a>
            </div>
        </div>
    );
}
