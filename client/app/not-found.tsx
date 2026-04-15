"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, Map } from "lucide-react";
import { motion } from "motion/react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 md:px-6">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-15%] right-[-5%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[150px]"
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="z-10 w-full max-w-3xl flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-12"
        >
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
          <div className="relative bg-background/40 backdrop-blur-2xl border border-primary/20 p-10 rounded-[2.5rem] shadow-2xl">
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Map className="w-20 h-20 text-primary" strokeWidth={1.5} />
              </motion.div>
              <div className="absolute -top-4 -right-4 bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-1 rounded-full shadow-lg rotate-12">
                LOST
              </div>
            </div>
          </div>
        </motion.div>

        <div className="text-center space-y-6 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="text-sm font-bold tracking-[0.3em] uppercase text-primary/80 mb-2">
              404 — Error
            </h1>
            <h2 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight leading-none mb-6">
              Page Not Found
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              We've searched every corner, but this page seems to have vanished
              into thin air. Let's get you back on track.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8"
          >
            <Button
              asChild
              size="lg"
              className="h-14 px-10 rounded-2xl text-base font-semibold shadow-[0_10px_40px_-10px_rgba(var(--primary),0.3)] hover:shadow-[0_15px_50px_-10px_rgba(var(--primary),0.4)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Link href="/" className="flex items-center gap-3">
                <Home className="w-5 h-5" />
                Return Home
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-14 px-10 rounded-2xl text-base font-semibold border-border/60 bg-background/50 backdrop-blur-sm hover:bg-muted/50 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              onClick={() => window.history.back()}
            >
              <div className="flex items-center gap-3">
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </div>
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.03] select-none text-[15vw] font-black whitespace-nowrap overflow-hidden">
        NOT FOUND • 404 • NOT FOUND • 404
      </div>
    </div>
  );
}
