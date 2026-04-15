import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Destinations() {
  return (
    <section className="py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <span className="text-primary tracking-[0.4em] text-sm block mb-6">
            AERO COLLECTIONS
          </span>
          <h2 className="text-5xl md:text-[84px] tracking-tighter leading-[0.85]">
            POPULAR <span className="text-primary">DESTINATIONS</span> <br />
            <span className="italic font-serif normal-case tracking-normal opacity-90">
              for the Modern Nomad.
            </span>
          </h2>
        </div>
        <button className="flex items-center gap-3 text-primary tracking-widest text-sm group hover:opacity-70 transition-all cursor-pointer">
          VIEW ALL DESTINATIONS
          <div className="bg-primary/10 p-3 group-hover:bg-primary transition-colors">
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-white transition-all" />
          </div>
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[750px]">
        {/* Main Featured Card - Tokyo */}
        <div className="md:col-span-8 group relative overflow-hidden bg-muted shadow-2xl">
          <Image
            className="object-contain transition-transform duration-1000 group-hover:scale-110"
            alt="Modern Tokyo cityscape"
            src="/images/tokyo.png"
            height={1000}
            width={1000}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/20 to-transparent group-hover:via-black/40 transition-all duration-700"></div>

          <div className="absolute top-8 right-8">
            <span className="bg-white px-5 py-2 text-sm  uppercase tracking-widest">
              From $1,240
            </span>
          </div>

          <div className="absolute bottom-0 left-0 p-10 md:p-16">
            <span className="text-white/60 text-sm  uppercase tracking-[0.4em] mb-4 block">
              East Asia / Japan
            </span>
            <h3 className="text-white text-5xl md:text-7xl  mb-6 italic tracking-tighter uppercase transition-transform duration-500 group-hover:-translate-y-2">
              Tokyo Metro
            </h3>
            <p className="text-white/70 text-lg md:text-xl max-w-sm font-medium tracking-tight leading-relaxed">
              Experience the perfect blend of ancestral tradition and future
              technology.
            </p>
          </div>
        </div>

        {/* Side Column */}
        <div className="md:col-span-4 flex flex-col gap-8">
          {/* Paris Card */}
          <div className="flex-1 group relative overflow-hidden bg-muted  shadow-xl">
            <Image
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              alt="Eiffel Tower Paris"
              src="/images/paris.png"
              height={300}
              width={600}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/10 to-transparent group-hover:via-black/40 transition-all duration-700"></div>
            <div className="absolute bottom-0 left-0 p-8 md:p-10">
              <span className="text-white/60 text-sm  uppercase tracking-[0.4em] mb-3 block">
                Europe / France
              </span>
              <h3 className="text-white text-3xl  italic tracking-tighter uppercase">
                Parisian Mornings
              </h3>
            </div>
          </div>

          {/* Banff Card */}
          <div className="flex-1 group relative overflow-hidden bg-muted shadow-xl">
            <Image
              
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              alt="Canadian Rockies"
              src="/images/canada.png"
              height={300}
              width={600}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/10 to-transparent group-hover:via-black/40 transition-all duration-700"></div>
            <div className="absolute bottom-0 left-0 p-8 md:p-10">
              <span className="text-white/60 text-sm  uppercase tracking-[0.4em] mb-3 block">
                North America / Canada
              </span>
              <h3 className="text-white text-3xl  italic tracking-tighter uppercase">
                Banff Heights
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
