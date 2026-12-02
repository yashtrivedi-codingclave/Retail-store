import { useId } from "react";

// Static adaptation of Magic UI’s Dot Pattern from the 21st.dev community catalog.
export function DotPattern() {
  const id = useId();

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full text-white/15 [mask-image:linear-gradient(140deg,transparent_40%,black)]">
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
