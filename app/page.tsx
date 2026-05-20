import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PointsSystem } from "@/components/landing/points-system";
import { LeaderboardDemo } from "@/components/landing/leaderboard-demo";
import { Prizes } from "@/components/landing/prizes";
import { FinalCTA } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <HowItWorks />
      <PointsSystem />
      <LeaderboardDemo />
      <Prizes />
      <FinalCTA />
      <Footer />
    </main>
  );
}
