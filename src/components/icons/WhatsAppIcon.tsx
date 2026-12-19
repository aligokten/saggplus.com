export default function WhatsAppIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-4.8A8.5 8.5 0 1 1 8 19.5L3 21z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1.5-.6 1.5-1.2 0-.3-.2-.5-.5-.6l-1.4-.6c-.3-.1-.6 0-.8.2l-.4.5c-1-.4-1.8-1.2-2.2-2.200l.5-.4c.2-.2.3-.5.2-.8l-.6-1.4c-.1-.3-.3-.5-.6-.5C9.6 8 9 8.9 9 9.5z" />
    </svg>
  );
}
