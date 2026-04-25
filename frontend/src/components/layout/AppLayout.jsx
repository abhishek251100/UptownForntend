import { NavLink, Outlet } from "react-router-dom"
import { LayoutDashboard, Users, UserPlus } from "lucide-react"
import { UptownLogo } from "@/components/brand/UptownLogo"
import { cn } from "@/lib/utils"

const linkClass =
  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
const activeClass = "bg-[#C9962A]/20 text-[#0F2040]"
const idleClass = "text-[#5c6478] hover:bg-[#0F2040]/5 hover:text-[#0F2040]"

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-[#FAF7F2]">
      <aside className="hidden w-56 shrink-0 border-r border-[#0F2040]/10 bg-white md:flex md:flex-col lg:w-60">
        <div className="border-b border-[#0F2040]/10 px-4 py-5">
          <UptownLogo compact to="/app" />
          <p className="mt-3 text-[0.65rem] font-medium uppercase tracking-wider text-[#5c6478]">
            Sales CRM
          </p>
        </div>
        <nav className="flex flex-1 flex-col gap-0.5 p-2">
          <NavLink
            to="/app"
            end
            className={({ isActive }) => cn(linkClass, isActive ? activeClass : idleClass)}
          >
            <LayoutDashboard className="size-4" />
            Dashboard
          </NavLink>
          <NavLink
            to="/app/leads"
            className={({ isActive }) => cn(linkClass, isActive ? activeClass : idleClass)}
          >
            <Users className="size-4" />
            Leads
          </NavLink>
          <NavLink
            to="/app/leads/new"
            className={({ isActive }) => cn(linkClass, isActive ? activeClass : idleClass)}
          >
            <UserPlus className="size-4" />
            Add lead
          </NavLink>
        </nav>
        <div className="border-t border-[#0F2040]/10 p-3">
          <a
            href="https://www.uptownspaces.in/"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-[#C9962A] underline-offset-2 hover:underline"
          >
            uptownspaces.in ↗
          </a>
          <NavLink
            to="/"
            className="mt-2 block text-xs text-[#5c6478] underline-offset-2 hover:text-[#0F2040] hover:underline"
          >
            Public site
          </NavLink>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-col gap-2 border-b border-[#0F2040]/10 bg-white px-4 py-3 md:hidden">
          <UptownLogo compact to="/app" />
          <nav className="flex gap-2 overflow-x-auto pb-1 text-sm">
            <NavLink
              to="/app"
              end
              className={({ isActive }) =>
                cn(
                  "shrink-0 rounded-full px-3 py-1 font-medium",
                  isActive ? "bg-[#0F2040] text-[#FAF7F2]" : "bg-[#FAF7F2] text-[#0F2040]"
                )
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/app/leads"
              className={({ isActive }) =>
                cn(
                  "shrink-0 rounded-full px-3 py-1 font-medium",
                  isActive ? "bg-[#0F2040] text-[#FAF7F2]" : "bg-[#FAF7F2] text-[#0F2040]"
                )
              }
            >
              Leads
            </NavLink>
            <NavLink
              to="/app/leads/new"
              className={({ isActive }) =>
                cn(
                  "shrink-0 rounded-full px-3 py-1 font-medium",
                  isActive ? "bg-[#0F2040] text-[#FAF7F2]" : "bg-[#FAF7F2] text-[#0F2040]"
                )
              }
            >
              Add
            </NavLink>
            <a
              href="https://www.uptownspaces.in/"
              target="_blank"
              rel="noreferrer"
              className="shrink-0 rounded-full bg-[#C9962A]/25 px-3 py-1 font-medium text-[#0F2040]"
            >
              Site
            </a>
          </nav>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
