"use client";

import { useState } from "react";

export const TabToggle: React.FC<{
  active?: "login" | "signup";
  onChange?: (tab: "login" | "signup") => void;
}> = ({ active = "login", onChange }) => {
  const [selected, setSelected] = useState<"login" | "signup">(active);

  const handleClick = (tab: "login" | "signup") => {
    setSelected(tab);
    onChange?.(tab);
  };

  return (
    <div className="flex justify-center w-full mt-4">
      <div className="inline-flex rounded-md bg-white/10 p-1 shadow-sm">
        <button
          type="button"
          onClick={() => handleClick("login")}
          className={`px-6 py-2 rounded-md font-medium transition-colors text-sm ${
            selected === "login"
              ? "bg-white text-black shadow-inner"
              : "text-white/90"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => handleClick("signup")}
          className={`px-6 py-2 rounded-md font-medium transition-colors text-sm ${
            selected === "signup"
              ? "bg-white text-black shadow-inner"
              : "text-white/90"
          }`}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};
