import { Link } from '@inertiajs/react';

export default function Breadcrumb({ items = [] }) {
    return (
        <nav aria-label="Breadcrumb" className="bg-gray-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 py-3">
                <ol className="flex items-center flex-wrap gap-1 text-sm">
                    {/* Home */}
                    <li className="flex items-center">
                        <Link
                            href="/"
                            className="flex items-center gap-1 text-gray-500 hover:text-[#991b1b] transition-colors duration-200"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            <span>Beranda</span>
                        </Link>
                    </li>

                    {items.map((item, index) => {
                        const isLast = index === items.length - 1;
                        return (
                            <li key={index} className="flex items-center">
                                {/* Chevron separator */}
                                <svg className="w-4 h-4 text-gray-300 mx-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>

                                {isLast ? (
                                    <span className="text-[#991b1b] font-medium">{item.label}</span>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className="text-gray-500 hover:text-[#991b1b] transition-colors duration-200"
                                    >
                                        {item.label}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </div>
        </nav>
    );
}
