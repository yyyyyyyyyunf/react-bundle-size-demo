import { SVGProps } from "react";

export const SettingsIcon = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg {...props} width="24" height="24" fill="none" viewBox="0 0 24 24">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
      />
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M19.6226 10.3954L18.5247 7.7448C18.3141 7.2708 17.7821 7 17.2155 7H6.78455C6.21795 7 5.6859 7.2708 5.47537 7.7448L4.37741 10.3954C3.80118 11.8003 3.80118 13.1997 4.37741 14.6046L5.47537 17.2552C5.6859 17.7292 6.21795 18 6.78455 18H17.2155C17.7821 18 18.3141 17.7292 18.5247 17.2552L19.6226 14.6046C20.1988 13.1997 20.1988 11.8003 19.6226 10.3954Z"
      />
    </svg>
  );
};

