import type { SVGProps } from "react"

const base: SVGProps<SVGSVGElement> = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
}

export function BasketballIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2v20M2 12h20" />
      <path d="M5 4.5c3 2.5 3 12.5 0 15M19 4.5c-3 2.5-3 12.5 0 15" />
    </svg>
  )
}

export function SoccerBallIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="m12 8 3.5 2.5-1.3 4.1H9.8l-1.3-4.1z" />
      <path d="M12 8V2.5M15.5 10.5l5.2-1.7M14.2 14.6l3.2 4.4M9.8 14.6 6.6 19M8.5 10.5 3.3 8.8" />
    </svg>
  )
}

export function PoolBallIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M10.3 10.2 12 9v6" />
    </svg>
  )
}
