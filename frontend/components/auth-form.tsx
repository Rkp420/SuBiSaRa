// components/auth-form.tsx
"use client"; // This component will use client-side hooks

import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { SuLogo } from "@/components/ui/su-logo";

export function AuthForm() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // --- Placeholder Functions (Connect to your Node.js backend) ---

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    console.log("Login attempt:", {
      email: loginEmail,
      password: loginPassword,
    });
    // TODO: Connect to your backend login API
    // Example:
    // try {
    //   const response = await fetch('/api/auth/login', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    //   });
    //   if (response.ok) {
    //     const data = await response.json();
    //     console.log('Login successful:', data);
    //     // Redirect to dashboard or home with token
    //   } else {
    //     const errorData = await response.json();
    //     console.error('Login failed:', errorData.message);
    //     // Show error to user
    //   }
    // } catch (error) {
    //   console.error('Network error during login:', error);
    // } finally {
    //   setIsLoading(false);
    // }
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API call
    setIsLoading(false);
    console.log("Login simulated");
    // On successful login, you'd navigate or set user state
  };

  const handleSignUp = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    if (signupPassword !== signupConfirmPassword) {
      alert("Passwords don't match!");
      setIsLoading(false);
      return;
    }
    if (!termsAccepted) {
      alert("You must accept the terms and conditions!");
      setIsLoading(false);
      return;
    }
    console.log("Signup attempt:", {
      name: signupName,
      email: signupEmail,
      password: signupPassword,
    });
    // TODO: Connect to your backend signup API
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API call
    setIsLoading(false);
    console.log("Signup simulated");
    // On successful signup, you'd log the user in or redirect to a verification page
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Attempting social login with ${provider}`);
    // TODO: Redirect to backend for OAuth flow
    // Example: window.location.href = `/api/auth/social/${provider}`;
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4"
      style={{
        // A more complex background for extra flair, still subtle
        backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Card
        className="w-full max-w-md bg-white/20 backdrop-filter backdrop-blur-lg border-2 border-white/30 text-white shadow-xl rounded-xl"
        // Dark mode styles for card
        // data-[theme='dark'] should be applied somewhere higher up if you implement dark mode
        // Or conditionally apply classes based on a theme context
      >
        <CardHeader className="flex flex-col items-center space-y-4 pt-8">
          <SuLogo />
          <Tabs
            defaultValue="login"
            className="w-full"
            onValueChange={(value) => setActiveTab(value as "login" | "signup")}
          >
            <TabsList className="grid w-full grid-cols-2 bg-white/30 text-white [&>button]:text-white [&>button]:data-[state=active]:bg-white [&>button]:data-[state=active]:text-primary">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            {/* --- Login Tab Content --- */}
            <TabsContent value="login" className="mt-6">
              <form onSubmit={handleLogin}>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="login-email">Email Address</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="bg-white/40 border-white/50 text-white placeholder:text-white/70 focus:ring-offset-transparent"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type="password" // Consider a state to toggle type="text"
                        placeholder="••••••••"
                        required
                        className="bg-white/40 border-white/50 text-white placeholder:text-white/70 focus:ring-offset-transparent"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        disabled={isLoading}
                      />
                      {/* You can add an eye icon here to toggle password visibility */}
                    </div>
                    <Button
                      variant="link"
                      className="px-0 text-sm text-white/80 self-end w-fit h-auto"
                      disabled={isLoading}
                    >
                      Forgot Password?
                    </Button>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? "Logging in..." : "Login to SuBiSaRa"}
                  </Button>
                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-white/30" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-transparent px-2 text-white/80">
                        Or continue with
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="w-full bg-white/30 border-white/50 text-white hover:bg-white/50"
                      onClick={() => handleSocialLogin("google")}
                      disabled={isLoading}
                    >
                      <svg
                        className="mr-2 h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12.24 10.27c.56 0 1.08.12 1.57.34l3.12-3.12c-1.1-1.04-2.52-1.74-4.13-1.74C7.74 5.75 4 9.5 4 14.5c0 3.73 2.13 6.95 5.23 8.3L12 19.34l.24-2.88H8c-.89 0-1.6-.71-1.6-1.6s.71-1.6 1.6-1.6h7.2c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H8c-.89 0-1.6-.71-1.6-1.6s.71-1.6 1.6-1.6h8c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H8c-.89 0-1.6-.71-1.6-1.6s.71-1.6 1.6-1.6h4.24z" />
                      </svg>
                      Google
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full bg-white/30 border-white/50 text-white hover:bg-white/50"
                      onClick={() => handleSocialLogin("github")}
                      disabled={isLoading}
                    >
                      <svg
                        className="mr-2 h-4 w-4"
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                      >
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2.0-.21.15-.46.55-.38C13.71 14.53 16 11.54 16 8c0-4.42-3.58-8-8-8z"></path>
                      </svg>
                      GitHub
                    </Button>
                  </div>
                </div>
              </form>
            </TabsContent>

            {/* --- Sign Up Tab Content --- */}
            <TabsContent value="signup" className="mt-6">
              <form onSubmit={handleSignUp}>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="signup-name">Full Name (Optional)</Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="John Doe"
                      className="bg-white/40 border-white/50 text-white placeholder:text-white/70 focus:ring-offset-transparent"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="signup-email">Email Address</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="bg-white/40 border-white/50 text-white placeholder:text-white/70 focus:ring-offset-transparent"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      required
                      className="bg-white/40 border-white/50 text-white placeholder:text-white/70 focus:ring-offset-transparent"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="signup-confirm-password">
                      Confirm Password
                    </Label>
                    <Input
                      id="signup-confirm-password"
                      type="password"
                      placeholder="••••••••"
                      required
                      className="bg-white/40 border-white/50 text-white placeholder:text-white/70 focus:ring-offset-transparent"
                      value={signupConfirmPassword}
                      onChange={(e) => setSignupConfirmPassword(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <div className="flex items-center space-x-2 mt-2">
                    <Checkbox
                      id="terms"
                      checked={termsAccepted}
                      onCheckedChange={(checked) =>
                        setTermsAccepted(checked as boolean)
                      }
                      className="border-white/50 data-[state=checked]:bg-primary data-[state=checked]:text-white"
                      disabled={isLoading}
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white/80"
                    >
                      I agree to the{" "}
                      <a href="#" className="underline hover:text-white">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="#" className="underline hover:text-white">
                        Privacy Policy
                      </a>
                      .
                    </label>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    disabled={isLoading}
                  >
                    {isLoading
                      ? "Creating account..."
                      : "Create SuBiSaRa Account"}
                  </Button>
                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-white/30" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-transparent px-2 text-white/80">
                        Or continue with
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="w-full bg-white/30 border-white/50 text-white hover:bg-white/50"
                      onClick={() => handleSocialLogin("google")}
                      disabled={isLoading}
                    >
                      <svg
                        className="mr-2 h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12.24 10.27c.56 0 1.08.12 1.57.34l3.12-3.12c-1.1-1.04-2.52-1.74-4.13-1.74C7.74 5.75 4 9.5 4 14.5c0 3.73 2.13 6.95 5.23 8.3L12 19.34l.24-2.88H8c-.89 0-1.6-.71-1.6-1.6s.71-1.6 1.6-1.6h7.2c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H8c-.89 0-1.6-.71-1.6-1.6s.71-1.6 1.6-1.6h8c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H8c-.89 0-1.6-.71-1.6-1.6s.71-1.6 1.6-1.6h4.24z" />
                      </svg>
                      Google
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full bg-white/30 border-white/50 text-white hover:bg-white/50"
                      onClick={() => handleSocialLogin("github")}
                      disabled={isLoading}
                    >
                      <svg
                        className="mr-2 h-4 w-4"
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                      >
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2.0-.21.15-.46.55-.38C13.71 14.53 16 11.54 16 8c0-4.42-3.58-8-8-8z"></path>
                      </svg>
                      GitHub
                    </Button>
                  </div>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardHeader>
        <CardFooter className="flex justify-center text-sm text-white/80 pb-6">
          <a href="#" className="hover:underline mx-2">
            Privacy Policy
          </a>{" "}
          •{" "}
          <a href="#" className="hover:underline mx-2">
            Terms of Service
          </a>{" "}
          •{" "}
          <a href="#" className="hover:underline mx-2">
            Help
          </a>
        </CardFooter>
      </Card>
    </div>
  );
}
