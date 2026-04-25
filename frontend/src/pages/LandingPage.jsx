import { Link } from "react-router-dom"
import { Building2, LineChart, Shield } from "lucide-react"
import { UptownLogo } from "@/components/brand/UptownLogo"
import { Button } from "@/components/ui/button"
import { LandingLeadForm } from "@/pages/landing/LandingLeadForm"

const highlights = [
  {
    icon: Building2,
    title: "Handpicked addresses",
    body: "Aligned with how buyers search on UpTown Spaces — budget bands, locality, and typology in one flow.",
  },
  {
    icon: LineChart,
    title: "Thoughtful pipeline",
    body: "Leads land with priority and follow-up dates so your team closes the loop from enquiry to site visit.",
  },
  {
    icon: Shield,
    title: "Fair, transparent motion",
    body: "Every status change and note is on one timeline — no more lost WhatsApp threads before the deal.",
  },
]

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#0b1630] text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,150,42,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(15,32,64,0.9),_#0b1630)]"
        aria-hidden
      />
      <div className="relative z-10">
        <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 md:px-8">
          <div className="flex items-center gap-4">
            <UptownLogo inverse />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-white/35 bg-white/5 text-white hover:bg-white/10"
            >
              <a href="https://www.uptownspaces.in/" target="_blank" rel="noreferrer">
                Main site
              </a>
            </Button>
            <Button asChild size="sm" className="bg-[#C9962A] text-[#0F2040] hover:bg-[#d9a73d]">
              <Link to="/app">Team login</Link>
            </Button>
          </div>
        </header>

        <main className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-2 md:grid-cols-2 md:gap-14 md:px-8 md:pt-6">
          <section className="space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#C9962A]">
              Thoughtful designs · Fair prices
            </p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-[2.75rem]">
              Enquiries that flow straight into your{" "}
              <span className="text-[#C9962A]">sales cockpit.</span>
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-white/75">
              Same database as the internal CRM at{" "}
              <a
                className="font-medium text-[#C9962A] underline-offset-2 hover:underline"
                href="https://www.uptownspaces.in/"
                target="_blank"
                rel="noreferrer"
              >
                uptownspaces.in
              </a>
              — book the callback, set site visits, and never lose context.
            </p>
            <ul className="grid gap-3 pt-1">
              {highlights.map(({ icon: Icon, title, body }) => (
                <li
                  key={title}
                  className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm"
                >
                  <Icon className="mt-0.5 size-5 shrink-0 text-[#C9962A]" />
                  <div>
                    <p className="font-semibold text-white">{title}</p>
                    <p className="mt-1 text-sm leading-snug text-white/65">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="md:pt-2">
            <LandingLeadForm />
          </section>
        </main>

        <footer className="border-t border-white/10 py-6 text-center text-xs text-white/45">
          © UpTown Spaces ·{" "}
          <a className="text-[#C9962A]/90 hover:underline" href="https://www.uptownspaces.in/">
            uptownspaces.in
          </a>{" "}
          · Internal app: <Link className="text-[#C9962A]/90 hover:underline" to="/app">/app</Link>
        </footer>
      </div>
    </div>
  )
}
