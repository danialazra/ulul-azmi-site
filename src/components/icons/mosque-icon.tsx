import type { SVGProps } from 'react';

export function MosqueIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M2 12v8h20v-8" />
      <path d="M3.5 7.5A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 8.5 3.5" />
      <path d="M12 4V2" />
      <path d="M4 20v-4" />
      <path d="M20 20v-4" />
      <path d="M8 20v-4" />
      <path d="M16 20v-4" />
      <path d="M12 20v-8" />
    </svg>
  );
}
