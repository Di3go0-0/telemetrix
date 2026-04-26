interface Props {
  size?: number;
}

export const Logo = ({ size = 20 }: Props) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Signal/pulse base */}
    <polyline points="2 17 6 13 10 17 14 9 18 13 22 7" />
    {/* Broadcast waves */}
    <path d="M8.5 3.5a8.5 8.5 0 0 1 7 0" opacity="0.5" />
    <path d="M6 5.5a12 12 0 0 1 12 0" opacity="0.3" />
    {/* Node dot */}
    <circle cx="12" cy="13" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);
