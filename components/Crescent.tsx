/** Decorative crescent echoing the firm's emblem. Purely visual. */
export default function Crescent({ className = "", id = "c" }: { className?: string; id?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" focusable="false">
      <defs>
        <mask id={`m-${id}`}>
          <rect width="400" height="400" fill="white" />
          <circle cx="232" cy="190" r="168" fill="black" />
        </mask>
      </defs>
      <circle cx="200" cy="200" r="190" fill="currentColor" mask={`url(#m-${id})`} />
    </svg>
  );
}
