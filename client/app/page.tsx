import { Hero } from "@/components/home/Hero";
import { Partners } from "@/components/home/Partners";
import { Destinations } from "@/components/home/Destinations";
import { Deals } from "@/components/home/Deals";
import { Features } from "@/components/home/Features";
import { Journal } from "@/components/home/Journal";
import { AppPromo } from "@/components/home/AppPromo";
import { Newsletter } from "@/components/home/Newsletter";
import { HomePageOverlays } from "@/components/home/HomePageOverlays"; // Import HomePageOverlays component

export default function Home() {
  return (
    <div className="flex w-full flex-col min-h-screen relative">
      {/* HomePageOverlays component */}
      <HomePageOverlays />

      <main className="grow">
        <div className="absolute top-0 inset-0"></div>
        <Hero />
        <Partners />
        <Destinations />
        <Deals />
        <Features />
        <Journal />
        <AppPromo />
        <Newsletter />
      </main>
    </div>
  );
}