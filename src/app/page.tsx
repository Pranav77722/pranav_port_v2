import { Hero } from '@/components/home/Hero'
import { AboutIntro } from '@/components/home/AboutIntro'
import { ProjectStrip } from '@/components/home/ProjectStrip'

export default function Home() {
  return (
    <main className="w-full block overflow-x-clip">
      {/* Hero Section — Spline rendered dynamically inside Hero */}
      <Hero />

      {/* About Intro */}
      <AboutIntro />

      {/* Project Strip */}
      <ProjectStrip />

      {/* Contact CTA */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <h2
            className="text-display-xl max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Let&apos;s build something extraordinary together.
          </h2>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 bg-white/[0.03] text-sm font-medium text-[var(--color-text-primary)] hover:bg-white/[0.08] hover:border-emerald-400/40 transition-all rounded-full"
            >
              Get in touch
            </a>
            <a
              href="mailto:khairepranav246@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-transparent text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors rounded-full"
            >
              khairepranav246@gmail.com
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
