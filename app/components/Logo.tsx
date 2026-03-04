export default function Logo({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            className={className}
        >
            <defs>
                <clipPath id="logo-squircle">
                    <rect width="512" height="512" rx="112" />
                </clipPath>
            </defs>

            <g clipPath="url(#logo-squircle)">
                <rect width="512" height="512" fill="#0f172a" />
                <path d="M 0 0 L 512 0 L 0 512 Z" fill="#10b981" />
                <path d="M 512 0 L 512 512 L 0 512 Z" fill="#3b82f6" />
                <rect
                    x="40"
                    y="40"
                    width="432"
                    height="432"
                    rx="88"
                    fill="#0f172a"
                />
                <text
                    x="180"
                    y="240"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontSize="144"
                    fontWeight="900"
                    textAnchor="middle"
                    fill="#10b981"
                    letterSpacing="-2"
                >
                    SSR
                </text>
                <line
                    x1="200"
                    y1="360"
                    x2="312"
                    y2="152"
                    stroke="#1e293b"
                    strokeWidth="32"
                    strokeLinecap="round"
                />
                <text
                    x="332"
                    y="360"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontSize="144"
                    fontWeight="900"
                    textAnchor="middle"
                    fill="#3b82f6"
                    letterSpacing="-2"
                >
                    CSR
                </text>
            </g>
        </svg>
    );
}
