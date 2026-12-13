const TITLES = new Set([
    'prof',
    'dr',
    'drs',
    'dra',
    'ir',
    'h',
    'hj',
    'sh',
    'mh',
    'mhum',
    'sag',
    'llm',
    'phd',
    'msi',
    'mcl',
    'mkn',
    'shi',
    'ma',
    'se',
    'ms',
    'mm',
    'mepm',
    'sip',
    'ssos',
    'sh',
    'mh',
    'mhum',
]);

export function getInitials(name = '') {
    if (!name) return '??';
    const words = name.split(/\s+/).filter(Boolean);
    const meaningful = words.filter((word) => {
        const clean = word.toLowerCase().replace(/[^a-z]/g, '');
        if (!clean) return false;
        if (TITLES.has(clean)) return false;
        if (clean.length === 1) return false;
        return true;
    });
    const source = meaningful.length > 0 ? meaningful : words;
    return source
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() || '')
        .join('') || '??';
}

export default getInitials;
