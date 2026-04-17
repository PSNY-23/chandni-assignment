import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  return (
    <section className="py-32">
      <div className="w-full text-center">
        <p className="text-primary tracking-[0.4em] text-sm mb-8">
          THE FIGHT CLUB
        </p>
        <h2 className="text-5xl md:text-7xl  mb-8 tracking-tighter uppercase leading-[0.9]">
          Minimalist{" "}
          <span className="italic font-serif normal-case tracking-normal text-primary">
            travel updates.
          </span>
        </h2>
        <p className="text-xl text-muted-foreground mb-16 font-medium tracking-tight leading-relaxed max-w-2xl mx-auto">
          No spam. Just curated routes, travel news, and exclusive early access
          to seasonal deals delivered directly to your inbox.
        </p>
        <form className="flex flex-col sm:flex-row gap-0 shadow-2xl border-2 border-primary/20 p-2 max-w-2xl mx-auto group focus-within:border-primary transition-colors">
          <Input
            className="flex-1 z-50 px-8 py-8 border-none focus-visible:ring-0 text-xl md:text-3xl font-medium"
            placeholder="Enter your email address"
            type="email"
          />
          <Button
            type="submit"
            className="px-6 py-2 h-auto bg-primary text-background text-lg  uppercase tracking-widest hover:bg-primary/90 transition-all"
          >
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
