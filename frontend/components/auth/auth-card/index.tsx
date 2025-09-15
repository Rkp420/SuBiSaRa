"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { AuthLogo } from "../auth-logo";
import { TabToggle } from "../tab-toggle";
import { FooterLinks } from "../footer-links";
import { LoginForm } from "../login-form";
import { SignupForm } from "../signup-form";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function AuthCard() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  return (
    <motion.div
      whileHover={{
        scale: 1.02,
        boxShadow: "0px 0px 80px rgba(56, 189, 248, 0.15)", // softer, scattered
      }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className="relative group w-full max-w-md"
    >
      {/* softer scattered aura */}
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.2),transparent_70%)] opacity-0 group-hover:opacity-100 blur-3xl transition-all duration-700" />

      {/* extra subtle gradient wash for depth */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-700" />

      <Card className="relative rounded-2xl shadow-lg bg-gradient-to-b from-slate-800/80 to-slate-900/80 backdrop-blur-md border border-slate-700 overflow-hidden">
        <CardHeader className="flex flex-col items-center space-y-4">
          <AuthLogo />
          <TabToggle active={activeTab} onChange={setActiveTab} />
        </CardHeader>

        <CardContent>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              {activeTab === "login" ? <LoginForm /> : <SignupForm />}
            </motion.div>
          </AnimatePresence>
        </CardContent>

        <CardFooter>
          <FooterLinks />
        </CardFooter>
      </Card>
    </motion.div>
  );
}
