export default function SectionTitle({ title, subtitle, centered = false }) {
    return (
        <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
            <div className={`flex items-center gap-3 mb-3 ${centered ? 'justify-center' : ''}`}>
                <div className="w-10 h-1 bg-[#d4a843] rounded-full" />
                <div className="w-3 h-1 bg-[#d4a843]/50 rounded-full" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{title}</h2>
            {subtitle && (
                <p className={`text-base text-gray-500 leading-relaxed ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
                    {subtitle}
                </p>
            )}
        </div>
    );
}
