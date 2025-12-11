import { SVGProps } from "react";

export const BellIcon = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg {...props} width="24" height="24" fill="none" viewBox="0 0 24 24">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M10 5C10 3.89543 10.8954 3 12 3C13.1046 3 14 3.89543 14 5C16.2091 5.52696 17.75 7.48887 17.75 9.9V13C17.75 13.9665 18.0335 14.75 18.5 15.5H5.5C5.9665 14.75 6.25 13.9665 6.25 13V9.9C6.25 7.48887 7.79086 5.52696 10 5Z"
      />
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M9 19C9 20.1046 9.89543 21 11 21H13C14.1046 21 15 20.1046 15 19"
      />
    </svg>
  );
};

