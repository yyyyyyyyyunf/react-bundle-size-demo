import { SVGProps } from "react";

export const EyeOffIcon = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg {...props} width="24" height="24" fill="none" viewBox="0 0 24 24">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M3 3L21 21M10.5 10.5C9.67157 11.3284 9.67157 12.6716 10.5 13.5C11.3284 14.3284 12.6716 14.3284 13.5 13.5M6.5 6.5C4.01472 8.98528 2 11.5 2 12C2 12 6 20 12 20C13.5 20 14.9 19.5 16 18.5M17.5 17.5C19.9853 15.0147 22 12.5 22 12C22 12 18 4 12 4C11.2 4 10.4 4.1 9.7 4.3"
      />
    </svg>
  );
};

