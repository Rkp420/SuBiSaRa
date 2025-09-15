"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { OAuthButtons } from "../oAuth-buttons";
import { InputField } from "../input-field";

export function SignupForm() {

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <form className="space-y-4">
        {/* Full Name */}
        <InputField
          id="name"
          label="Full Name"
          placeholder="Enter your full name"
        />

        <InputField
          id="email"
          label="Email Address"
          type="email"
          placeholder="Enter your email"
        />

        <InputField
          id="password"
          label="Password"
          placeholder="Enter your password"
          withPasswordToggle
        />

        <InputField
          id="confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder="Re-enter your password"
        />
        {/* Submit */}
        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
          Create Account
        </Button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-2">
        <span className="flex-grow border-t border-slate-700"></span>
        <span className="text-slate-400 text-xs">OR</span>
        <span className="flex-grow border-t border-slate-700"></span>
      </div>

      <OAuthButtons />
    </motion.div>
  );
}
