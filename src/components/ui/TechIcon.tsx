import React from "react";

interface TechIconProps {
  name: string;
  className?: string;
}

export default function TechIcon({ name, className = "w-6 h-6" }: TechIconProps) {
  const normName = name.toLowerCase().replace(/[\s&.]/g, "");

  switch (normName) {
    case "react":
    case "reactnative":
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="0" cy="0" r="2.05" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 180 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="nextjs-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
            <circle cx="90" cy="90" r="90" fill="white" />
          </mask>
          <g mask="url(#nextjs-mask)">
            <circle cx="90" cy="90" r="90" fill="black" stroke="currentColor" strokeWidth="6" />
            <path d="M149.508 157.52L69.142 54H54v72h13.5V67.87l66.216 85.13a89.654 89.654 0 0015.792-15.48z" fill="currentColor" />
            <rect x="112.5" y="54" width="13.5" height="72" fill="currentColor" />
          </g>
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zm11.753 11.233h2.36v7.712c0 1.25-.373 2.18-1.12 2.793-.746.612-1.878.918-3.397.918-1.11 0-2.072-.18-2.883-.54v-2.316c.866.52 1.77.78 2.712.78 1.487 0 2.23-.715 2.23-2.146V11.23h.098zm6.54-.03c1.236 0 2.28.327 3.132.98l-1.077 2.115c-.686-.49-1.4-.735-2.143-.735-.49 0-.895.105-1.215.315-.32.21-.48.514-.48.91 0 .34.135.617.406.83.27.213.784.445 1.542.697 1.41.47 2.378.98 2.903 1.53.525.55.787 1.303.787 2.26 0 1.12-.423 2.01-1.27 2.67-.847.66-2.023.99-3.53.99-1.397 0-2.673-.34-3.83-1.02l1.078-2.13c1.078.647 2.072.97 2.983.97.588 0 1.05-.125 1.383-.375.333-.25.5-.6.5-1.05 0-.39-.145-.7-.435-.93-.29-.23-.88-.497-1.77-.8-1.353-.467-2.262-.977-2.727-1.53-.465-.553-.698-1.29-.698-2.21 0-1.066.392-1.93 1.177-2.592.785-.662 1.838-.993 3.158-.993z" />
        </svg>
      );

    case "tailwindcss":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 3c-1.2 0-2.4.6-3 1.8L3.6 15c-.6 1.2-.6 2.4 0 3.6l1.4 2.8c.6 1.2 1.8 1.8 3 1.8h8c1.2 0 2.4-.6 3-1.8l1.4-2.8c.6-1.2.6-2.4 0-3.6L15 4.8c-.6-1.2-1.8-1.8-3-1.8z" />
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0L3.13 5.12v10.24L12 20.48l8.87-5.12V5.12L12 0zm7.37 14.38l-7.37 4.25-7.37-4.25V6.1l7.37-4.25 7.37 4.25v8.28z" />
          <path d="M12 4.67l-5.32 3.07v6.14L12 16.95l5.32-3.07V7.74L12 4.67zm4.07 8.35L12 15.33l-4.07-2.31V8.7l4.07-2.31 4.07 2.31v4.32z" />
        </svg>
      );

    case "expressjs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fontSize="11" fontWeight="900" letterSpacing="-0.5">ex</text>
          <rect x="1" y="1" width="22" height="22" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C7.5 4.5 7.5 9.75 7.5 13.5c0 4.14 2.01 7.5 4.5 7.5s4.5-3.36 4.5-7.5C16.5 9.75 16.5 4.5 12 0zm.75 18.72c-.22.03-.49.03-.75 0V3.74c1.88 2.25 2.25 5.62 2.25 8.26 0 3-.6 5.86-1.5 6.72zm-1.5 0c-.9-.86-1.5-3.72-1.5-6.72 0-2.64.38-6 2.25-8.26v14.98z" />
          <path d="M12 21v3h1v-3h-1z" />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.91 0c-1.8 0-3.36.14-4.66.41-2.9.61-3.1 1.93-3.1 4.53V7.2h8.04V8.4H4.15C1.84 8.4.88 9.38.48 12.28c-.51 3.66.08 5 .74 5.92.93 1.3 2.45 1.4 4.54 1.4h1.76v-2.91c0-2.12.92-3.8 2.82-3.8h4.55c1.86 0 3.29-1.42 3.29-3.29V4.94c0-2.6-.2-3.92-3.1-4.53C15.07.14 13.62 0 11.91 0zm-4 2.1c.58 0 1.05.47 1.05 1.05 0 .58-.47 1.05-1.05 1.05a1.06 1.06 0 01-1.05-1.05c0-.58.47-1.05 1.05-1.05zM19.34 4.4v2.91c0 2.12-.92 3.8-2.82 3.8H11.9c-1.86 0-3.29 1.42-3.29 3.29v4.66c0 2.6.2 3.92 3.1 4.53 1.3.27 2.75.41 4.46.41 1.8 0 3.36-.14 4.66-.41 2.9-.61 3.1-1.93 3.1-4.53V16.8h-8.04v-1.2h8.04c2.31 0 3.27-.98 3.67-3.88.51-3.66-.08-5-.74-5.92-.93-1.3-2.45-1.4-4.54-1.4h-1.76zM15.91 19.9c.58 0 1.05.47 1.05 1.05 0 .58-.47 1.05-1.05 1.05a1.06 1.06 0 01-1.05-1.05c0-.58.47-1.05 1.05-1.05z" />
        </svg>
      );

    case "gitgithub":
    case "git":
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C9.24 2 7 4.24 7 7c0 1.94 1.1 3.62 2.72 4.46C8.1 12.3 7 13.98 7 16c0 2.76 2.24 5 5 5s5-2.24 5-5c0-2.02-1.1-3.7-2.72-4.54C15.9 10.62 17 8.94 17 7c0-2.76-2.24-5-5-5zm-2.5 5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5-2.5-1.12-2.5-2.5zm0 9c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5-2.5-1.12-2.5-2.5z" />
        </svg>
      );

    // Service Icons
    case "websitedevelopment":
    case "globe":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );

    case "mobileappdevelopment":
    case "phone":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      );

    case "uiuxdesign":
    case "palette":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.01445 19.1559 5.09238 19.2338 5.1432 19.3242C5.23932 19.4952 5.23668 19.7042 5.13626 19.8724C5.08316 19.9614 4.99616 20.0224 4.82216 20.1444C4.16116 20.6074 3.73816 21.0964 3.73816 21.6884C3.73816 21.8604 3.87716 22 4.04916 22H12Z" />
          <circle cx="7.5" cy="10.5" r="1.5" fill="currentColor" />
          <circle cx="11.5" cy="7.5" r="1.5" fill="currentColor" />
          <circle cx="16.5" cy="9.5" r="1.5" fill="currentColor" />
          <circle cx="15.5" cy="14.5" r="1.5" fill="currentColor" />
        </svg>
      );

    case "aiintegration":
    case "robot":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="11" width="18" height="10" rx="2" />
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v4M8 15h.01M16 15h.01" />
        </svg>
      );

    // Default icon
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}
