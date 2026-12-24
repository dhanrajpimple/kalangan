const spokes = Array.from({ length: 8 }, (_, i) => i * 45);

/** Rangoli line drawing. Purely decorative. */
export default function Rangoli({ className }: { className?: string }) {
    return (
        <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle r="16" pathLength={1} className="rangoli-line" />
            {spokes.map(angle => (
                <g key={angle} transform={`rotate(${angle})`}>
                    <path pathLength={1} className="rangoli-line" d="M0-22C-26-48-26-78 0-104 26-78 26-48 0-22Z" />
                    <path pathLength={1} className="rangoli-line" d="M0-104C-18-128-52-122-52-96-52-78-30-74-28-90M0-104C18-128 52-122 52-96" />
                    <path pathLength={1} className="rangoli-line" d="M0-118C-22-140-20-166 0-186 20-166 22-140 0-118Z" />
                    <g transform="rotate(22.5)">
                        <path pathLength={1} className="rangoli-line" d="M0-128C-14-144-12-158 0-170 12-158 14-144 0-128Z" />
                        <circle cy="-184" r="4" fill="currentColor" stroke="none" />
                        <circle cy="-60" r="3.5" fill="currentColor" stroke="none" />
                    </g>
                    <circle cy="-62" r="4.5" fill="currentColor" stroke="none" />
                    <circle cy="-150" r="4" fill="currentColor" stroke="none" />
                </g>
            ))}
        </svg>
    );
}
