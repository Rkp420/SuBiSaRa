"use client";

import { useState, useEffect } from "react";
import { AuthCard } from "@/components/auth/auth-card";

export default function AuthPage() {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setPos({
        x: (e.clientX / innerWidth) * 100,
        y: (e.clientY / innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-fixed bg-cover transition-all duration-300"
      style={{
        background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, 
          rgba(100, 100, 150, 0.5) 0%, 
          rgba(50, 50, 80, 0.8) 50%, 
          rgba(30, 30, 45, 1) 100%)`,
      }}
    >
      <AuthCard />
    </div>
  );
}
