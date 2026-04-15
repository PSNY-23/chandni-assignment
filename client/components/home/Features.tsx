import { features } from "@/lib/data";
export function Features() {
  return (
    <section className="py-32 w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
        {features.map((f, idx) => (
          <div key={idx} className="space-y-10 group">
            <div className="w-20 h-20 bg-primary/5 flex items-center justify-center mb-10 rounded-none group-hover:bg-primary transition-all duration-500">
              <f.icon className="text-primary w-10 h-10 group-hover:text-white transition-colors" />
            </div>
            <div>
              <h3 className="text-2xl  uppercase tracking-tight mb-4 italic">
                {f.title}
              </h3>
              <p className="text-lg text-muted-foreground font-medium tracking-tight leading-relaxed">
                {f.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
