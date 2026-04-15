import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stories } from "@/lib/data";

export function Journal() {
  return (
    <section className="py-32 bg-background border-t border-border/40 overflow-hidden">
      <div className="w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-primary  uppercase tracking-[0.4em] text-sm block mb-6">
              The Lifestyle
            </span>
            <h2 className="text-5xl md:text-7xl  tracking-tighter uppercase leading-[0.9]">
              Travel{" "}
              <span className="italic font-serif normal-case tracking-normal text-primary">
                Journal
              </span>
            </h2>
          </div>
          <Link
            className="flex items-center gap-3 text-primary  uppercase tracking-widest text-sm group hover:opacity-70 transition-all"
            href="#"
          >
            Read Journal
            <div className="bg-primary/10 p-3 rounded-none group-hover:bg-primary transition-colors">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-white transition-all" />
            </div>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {stories.map((story, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative aspect-video overflow-hidden mb-8 shadow-2xl rounded-none">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  alt={story.title}
                  src={story.image}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              </div>
              <span className="text-sm  uppercase tracking-[0.3em] text-primary">
                {story.tag}
              </span>
              <h3 className="text-3xl md:text-4xl  mt-4 mb-6 group-hover:text-primary transition-colors tracking-tighter italic">
                {story.title}
              </h3>
              <p className="text-lg text-muted-foreground font-medium tracking-tight leading-relaxed line-clamp-2">
                {story.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
