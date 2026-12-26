const categoryIcons = {
    All: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <rect x="16" y="22" width="10" height="22" rx="2" />
            <rect x="27" y="18" width="10" height="26" rx="2" />
            <rect x="38" y="14" width="10" height="30" rx="2" />
            <path d="M16 44h32" />
        </svg>
    ),
    "Self-Development": (
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M22 42c6-8 10-15 10-24" />
            <path d="M32 18c3 6 8 11 14 16" />
            <path d="M32 18V8" />
            <path d="M22 42c4 4 10 6 18 6" />
            <path d="M16 48c7-4 11-6 16-6 8 0 12 2 16 6" />
        </svg>
    ),
    Fantasy: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M20 42l12-24 12 24-12-8-12 8Z" />
            <path d="M18 46h28" />
            <path d="M32 18V8" />
            <path d="M27 12h10" />
        </svg>
    ),
    Fiction: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M16 18c0-3 2-6 6-6h20c4 0 6 3 6 6v27c0 3-2 6-6 6H22c-4 0-6-3-6-6V18Z" />
            <path d="M23 16v31" />
            <path d="M41 16v31" />
            <path d="M16 28h32" />
        </svg>
    ),
    Memoir: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <rect x="18" y="14" width="28" height="36" rx="3" />
            <path d="M23 24h18" />
            <path d="M23 31h18" />
            <path d="M23 38h12" />
            <path d="M41 14v36" />
        </svg>
    ),
    default: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <rect x="18" y="18" width="28" height="28" rx="4" />
            <path d="M24 24h16" />
            <path d="M24 32h16" />
            <path d="M24 40h10" />
        </svg>
    ),
};
export default categoryIcons;