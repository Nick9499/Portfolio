import { Hero } from "@/components/sections/Hero"
import { MetricsBar } from "@/components/sections/MetricsBar"
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid"
import { PersonalProjects } from "@/components/sections/PersonalProjects"
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline"
import { TechArchitecture } from "@/components/sections/TechArchitecture"

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-paper text-ink selection:bg-accent-soft selection:text-ink transition-colors duration-200">
      <Hero />
      <MetricsBar />
      <CaseStudyGrid />
      <PersonalProjects />
      <ExperienceTimeline />
      <TechArchitecture />
    </div>
  )
}
