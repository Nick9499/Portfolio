import { Hero } from "@/components/sections/Hero"
import { MetricsBar } from "@/components/sections/MetricsBar"
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid"
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline"
import { TechArchitecture } from "@/components/sections/TechArchitecture"

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Hero />
      <MetricsBar />
      <CaseStudyGrid />
      <ExperienceTimeline />
      <TechArchitecture />
    </div>
  )
}
