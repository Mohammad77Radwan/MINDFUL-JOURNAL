import { Hero } from "@/components/hero"
import { RecentEntries } from "@/components/recent-entries"
import { StatsOverview } from "@/components/stats-overview"
import { SkipToContent } from "@/components/skip-to-content"

export default function Home() {
  return (
    <>
      <SkipToContent />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <RecentEntries />
            </div>
            <div>
              <StatsOverview />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
