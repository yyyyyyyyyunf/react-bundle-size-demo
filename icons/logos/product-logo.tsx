import { SVGProps } from "react";

export const ProductLogo = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      {...props}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="32" height="32" rx="4" fill="#03A5CC" />

      <path
        d="M10 8H22C23.1046 8 24 8.89543 24 10V22C24 23.1046 23.1046 24 22 24H10C8.89543 24 8 23.1046 8 22V10C8 8.89543 8.89543 8 10 8Z"
        fill="url(#paint0_linear_taskflow)"
        fillOpacity="0.8"
      />
      <path
        d="M12 14L14.5 16.5L20 11"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <defs>
        <linearGradient
          id="paint0_linear_taskflow"
          x1="8"
          y1="8"
          x2="24"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#52C4DF" />
          <stop offset="1" stopColor="#03A5CC" />
        </linearGradient>
      </defs>
    </svg>
  );
};

