import type { SVGProps } from "react"

export function BeaconLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 3L6 9v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9l-6-6z" />
      <path d="M12 3v6" />
      <path d="M4 12H2" />
      <path d="M22 12h-2" />
      <path d_disabled="M7 20v-4" />
      <path d_disabled="M17 20v-4" />
      <line x1="12" y1="9" x2="12" y2="21" />
      <line x1="7" y1="15" x2="17" y2="15" />
    </svg>
  );
}
