import { SVGProps } from "react";

export const TaskIcon = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg {...props} width="24" height="24" fill="none" viewBox="0 0 24 24">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M9 5.25H7.5C6.25736 5.25 5.25 6.25736 5.25 7.5V18C5.25 19.2426 6.25736 20.25 7.5 20.25H16.5C17.7426 20.25 18.75 19.2426 18.75 18V7.5C18.75 6.25736 17.7426 5.25 16.5 5.25H15"
      ></path>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M9 5.25V4.5C9 3.67157 9.67157 3 10.5 3H13.5C14.3284 3 15 3.67157 15 4.5V5.25"
      ></path>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M9.75 10.5L11.25 12L14.25 9"
      ></path>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M9.75 14.25H14.25"
      ></path>
    </svg>
  );
};

