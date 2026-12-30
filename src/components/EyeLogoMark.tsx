interface EyeLogoMarkProps {
  className?: string;
}

export function EyeLogoMark({ className = 'w-8 h-6' }: EyeLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 20C11 9.5 20.5 4.5 32 4.5C43.5 4.5 53 9.5 60 20C53 30.5 43.5 35.5 32 35.5C20.5 35.5 11 30.5 4 20Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="20" r="10.5" fill="#0B4F9E" />
      <circle cx="32" cy="20" r="8" fill="#3B82F6" />
      <circle cx="32" cy="20" r="4.5" fill="#0F172A" />
      <circle cx="29" cy="17" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}
