import * as React from "react"

interface BrandLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string
  className?: string
}

export function BrandLogo({ size = 28, className = "", ...props }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className={`shrink-0 rounded-lg shadow-xs select-none ${className}`}
      aria-label="Subhajit Sarkar Logo"
      role="img"
      {...props}
    >
      <rect width="100" height="100" rx="24" fill="#09090b" />
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="22"
        stroke="#27272a"
        strokeWidth="3"
      />
      <path
        d="M38 28L24 48H48L34 72"
        stroke="#ffffff"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M66 28L52 48H76L62 72"
        stroke="#10b981"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
