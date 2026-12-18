import { Link } from '@tanstack/react-router'
import {
  Backpack,
  BookOpen,
  Bot,
  ChevronDown,
  Compass,
  LayoutDashboard,
  Map,
  Menu,
  Newspaper,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { UniBadge, UniversityPicker } from '@/components/university-picker'
import { useCompanion } from '@/lib/companion-store'

export const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/maps', label: 'Campus maps', icon: Map },
  { to: '/tools', label: 'Student tools', icon: Backpack },
  { to: '/study', label: 'Study hub', icon: BookOpen },
  { to: '/news', label: 'Daily news', icon: Newspaper },
  { to: '/explore', label: 'Explore nearby', icon: Compass },
  { to: '/assistant', label: 'CampusAI', icon: Bot },
] as const

export function Logo() {
  return (
    <Link
      to="/"
      className="group flex items-center gap-2.5"
      aria-label="Student Companion home"
    >
      <span className="relative grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
          <path
            d="M12 3 2 8l10 5 8-4v6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 10.5V15c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute -top-1 -right-1 size-3 rounded-full border-2 border-background bg-sun" />
      </span>
      <span className="font-display text-lg leading-none font-bold tracking-tight">
        Student<span className="text-primary">Companion</span>
      </span>
    </Link>
  )
}

function UniButton({ compact = false }: { compact?: boolean }) {
  const { university, ready } = useCompanion()
  return (
    <UniversityPicker>
      <Button
        variant="outline"
        className="h-10 gap-2 rounded-full pr-3 pl-1.5"
        aria-label="Choose university"
      >
        {ready && university ? (
          <>
            <UniBadge
              u={university}
              className="size-7 rounded-full text-[9px]"
            />
            <span className="max-w-32 truncate">{university.short}</span>
          </>
        ) : (
          <>
            <span className="grid size-7 place-items-center rounded-full bg-sun text-sun-foreground">
              🎓
            </span>
            <span>{compact ? 'Campus' : 'Pick your campus'}</span>
          </>
        )}
        <ChevronDown className="size-3.5 text-muted-foreground" />
      </Button>
    </UniversityPicker>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-content items-center gap-4 px-4 sm:px-6">
        <Logo />
        <nav
          aria-label="Main"
          className="ml-4 hidden items-center gap-0.5 xl:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground motion-reduce:transition-none"
              activeProps={{ className: 'bg-secondary !text-foreground' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden sm:block">
            <UniButton />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="xl:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle className="font-display">Menu</SheetTitle>
                <SheetDescription>
                  Everything for campus life, in one place.
                </SheetDescription>
              </SheetHeader>
              <div className="px-4 sm:hidden">
                <UniButton compact />
              </div>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-2">
                {navItems.map((item) => (
                  <SheetClose key={item.to} asChild>
                    <Link
                      to={item.to}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium hover:bg-accent"
                      activeProps={{ className: 'bg-secondary' }}
                    >
                      <item.icon className="size-4 text-primary" />
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
