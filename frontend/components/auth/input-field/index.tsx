"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FieldError } from "react-hook-form";

interface InputFieldProps {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  error?: FieldError;
  withPasswordToggle?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  id,
  label,
  type = "text",
  placeholder,
  error,
  withPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = withPasswordToggle
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <div className="space-y-2 relative">
      <Label htmlFor={id} className="text-gray-300">
        {label}
      </Label>

      <motion.div
        key={inputType}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Input
          id={id}
          type={inputType}
          placeholder={placeholder}
          className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-400 
                     focus-visible:ring-0 focus-visible:border-blue-500 pr-10"
        />
      </motion.div>

      {withPasswordToggle && (
        <button
          type="button"
          onClick={() => setShowPassword((p) => !p)}
          className="absolute top-[40px] right-3 -translate-y-1/2 text-gray-400 
                     hover:text-gray-200 transition-colors"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={showPassword ? "off" : "on"}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      )}

      {error && <p className="text-sm text-red-400">{error.message}</p>}
    </div>
  );
};
