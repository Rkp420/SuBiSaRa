"use client";

import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";
import { FcGoogle } from "react-icons/fc"; // Google icon

export function OAuthButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Google */}
      <Button
        type="button"
        className="flex-1 flex items-center justify-center gap-2
                   bg-white text-slate-800 hover:bg-slate-100
                   border border-slate-300 rounded-lg shadow-sm
                   font-medium"
        // onClick={() => signIn("google")}
      >
        <FcGoogle className="w-5 h-5" />
        <span>Continue with Google</span>
      </Button>

      {/* GitHub */}
      <Button
        type="button"
        className="flex-1 flex items-center justify-center gap-2
                   bg-white text-slate-800 hover:bg-slate-100
                   border border-slate-300 rounded-lg shadow-sm
                   font-medium"
        // onClick={() => signIn("github")}
      >
        <Github className="w-5 h-5 text-slate-800" />
        <span>Continue with GitHub</span>
      </Button>
    </div>
  );
}
