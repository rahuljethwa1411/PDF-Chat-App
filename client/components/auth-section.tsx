"use client";

import { SignIn, SignUp } from '@clerk/nextjs';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function AuthSection() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="flex-1 lg:w-1/2 flex flex-col items-center justify-center bg-white dark:bg-black p-8">
      <div className="w-full max-w-md">
        {/* Toggle between Sign In and Sign Up */}
        <div className="flex gap-2 mb-8 border border-border p-1 rounded-lg bg-muted/50">
          <button
            onClick={() => setIsSignUp(false)}
            className={cn(
              "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all",
              !isSignUp
                ? "bg-white dark:bg-black text-foreground shadow-sm border border-border"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsSignUp(true)}
            className={cn(
              "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all",
              isSignUp
                ? "bg-white dark:bg-black text-foreground shadow-sm border border-border"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Sign Up
          </button>
        </div>

        {/* Clerk Components */}
        <div className="flex justify-center">
          {isSignUp ? (
            <SignUp 
              routing="hash"
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "border border-border bg-white dark:bg-black shadow-none",
                }
              }}
            />
          ) : (
            <SignIn 
              routing="hash"
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "border border-border bg-white dark:bg-black shadow-none",
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

