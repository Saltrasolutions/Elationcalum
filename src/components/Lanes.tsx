/** White turf lanes running to a vanishing point, after the floor at Elation Fitness Training. */
export function Lanes({ className = "" }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 size-full ${className}`} viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
      {[-1150, -560, -60, 390, 830, 1310, 1900].map((x) => (
        <polygon key={x} fill="currentColor" points={`${560 + x * 0.12},0 ${563 + x * 0.12},0 ${x + 34},600 ${x},600`} />
      ))}
    </svg>
  );
}
