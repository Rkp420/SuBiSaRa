// components/ui/su-logo.tsx
import React from "react";

export function SuLogo() {
  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      {/* You can replace this SVG with your actual logo SVG or an Image component */}
      <svg
        width="60"
        height="60"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M12 2L2 12L12 22L22 12L12 2ZM12 4.8L18.2 11H5.8L12 4.8ZM4.8 12L12 19.2L19.2 12H4.8Z"
          fill="currentColor"
        />
        <path
          d="M12 7L17 12H7L12 7ZM7 12L12 17L17 12H7Z"
          fill="currentColor"
          className="text-muted-foreground" // Inner part with a slightly different shade
        />
      </svg>

      <h1 className="text-3xl font-bold tracking-tight text-primary">
        SuBiSaRa
      </h1>
      <p className="text-sm text-muted-foreground">Connect. Share. Be You.</p>
    </div>
  );
}
