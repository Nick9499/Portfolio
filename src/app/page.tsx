import { Hero } from "@/components/sections/Hero"
import { MetricsBar } from "@/components/sections/MetricsBar"
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid"
import { PersonalProjects } from "@/components/sections/PersonalProjects"
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline"
import { TechArchitecture } from "@/components/sections/TechArchitecture"

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-800 dark:selection:text-emerald-200 transition-colors duration-200">
      <Hero />
      <MetricsBar />
      <CaseStudyGrid />
      <PersonalProjects />
      <ExperienceTimeline />
      <TechArchitecture />
    </div>
  )
}
