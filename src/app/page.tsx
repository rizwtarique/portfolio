import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { AchievementsSection } from "@/components/sections/achievements";
import { TimelineSection } from "@/components/sections/timeline";
import { NowSection } from "@/components/sections/now";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <AchievementsSection />
      <TimelineSection />
      <NowSection />
    </div>
  );
}
