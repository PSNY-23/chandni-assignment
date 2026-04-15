"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { partners } from "@/lib/data";

export const Partners = () => {
  const half = Math.ceil(partners.length / 2);
  const row1 = partners.slice(0, half);
  const row2 = partners.slice(half);

  return (
    <section className="py-24 overflow-hidden relative bg-background">
      <div className="w-full">
        <p className="text-center text-sm lg:text-lg font-bold tracking-[0.5em] text-muted-foreground/60 mb-12 uppercase">
          CONNECT WITH 100+ GLOBAL CARRIERS
        </p>

        <div className="space-y-6">
          <div className="relative flex items-center">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-background to-transparent z-20 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-background to-transparent z-20 pointer-events-none" />

            <motion.div
              className="flex gap-8 items-center"
              animate={{
                x: ["0%", "-50%"],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 60,
                  ease: "linear",
                },
              }}
            >
              {[...row1, ...row1, ...row1].map((partner, index) => (
                <div
                  key={`${partner.iata}-${index}-1`}
                  className="flex flex-col items-center gap-1 transition-all duration-700 group"
                >
                  <div className="bg-card flex items-center justify-center w-36 h-18 md:w-44 md:h-22 p-6 shadow-sm transition-all duration-500 transform group-hover:-translate-y-1 group-hover:shadow-sm">
                    <div className="relative w-full h-full">
                      <Image
                        src={`/airline-logos/${partner.iata}.png`}
                        alt={partner.name}
                        fill
                        className="object-contain"
                        sizes="(max-width: 640px) 9rem, (max-width: 768px) 11rem, 12rem"
                      />
                    </div>
                  </div>
                  <span className="text-[8px] md:text-[12px] tracking-[0.2em] font-semibold text-muted-foreground uppercase">
                    {partner.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 - Opposite Direction */}
          <div className="relative flex items-center">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-background to-transparent z-20 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-background to-transparent z-20 pointer-events-none" />

            <motion.div
              className="flex whitespace-nowrap gap-8 items-center"
              animate={{
                x: ["-50%", "0%"],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 60,
                  ease: "linear",
                },
              }}
            >
              {[...row2, ...row2, ...row2].map((partner, index) => (
                <div
                  key={`${partner.iata}-${index}-2`}
                  className="flex flex-col items-center gap-1 transition-all duration-700 cursor-default group"
                >
                  <div className="bg-card flex items-center justify-center w-36 h-18 md:w-44 md:h-22 p-6 shadow-sm transition-all duration-500 transform group-hover:-translate-y-1">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        fill
                        src={`/airline-logos/${partner.iata}.png`}
                        alt={partner.name}
                        className="object-contain"
                        sizes="(max-width: 640px) 9rem, (max-width: 768px) 11rem, 12rem"
                      />
                    </div>
                  </div>
                  <span className="text-[8px] md:text-[12px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
                    {partner.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
