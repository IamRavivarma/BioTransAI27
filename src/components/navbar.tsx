"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { authClient, useSession } from "@/lib/auth-client"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Technical", href: "#" },
  { label: "Sponsorship", href: "#" },
  { label: "Awards", href: "#" },
  { label: "Delegate", href: "#" },
  { label: "Past Meet", href: "#" },
  { label: "Download", href: "#" },
  { label: "Souvenir", href: "#" },
  { label: "Advertisement", href: "#" },
  { label: "Venue", href: "#" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { data: session, isPending } = useSession()

  const handleLogout = async () => {
    await authClient.signOut()
    setOpen(false)
    router.push("/")
    router.refresh()
  }

  return (
    <header className="bg-card border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Desktop layout ── */}
        <div className="hidden md:flex items-center gap-3 py-2">

          {/* Logo — fixed left */}
          <Link href="/" className="text-xl font-bold tracking-tight text-foreground shrink-0 pr-2">
            BioTransAI27
          </Link>

          {/* Nav links — fills remaining space, wraps to next line only when needed */}
          <nav className="flex-1 flex flex-wrap items-center gap-x-0.5 gap-y-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Login / Register or user state — fixed right */}
          <div className="flex items-center gap-2 shrink-0 pl-2">
            {isPending ? null : session ? (
              <>
                <span className="text-xs font-medium text-muted-foreground px-1 whitespace-nowrap">
                  {session.user.name}
                </span>
                <button onClick={handleLogout} className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Login
                </Link>
                <Link href="/signup" className={buttonVariants({ size: "sm" })}>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>

        {/* ── Mobile layout ── */}
        <div className="md:hidden flex h-14 items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight text-foreground">
            BioTransAI27
          </Link>
          <button
            className="p-2 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={cn("md:hidden border-t border-border", open ? "block" : "hidden")}>
        <div className="px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-3 border-t border-border mt-1">
            {isPending ? null : session ? (
              <button
                onClick={handleLogout}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1 justify-center")}
              >
                Logout ({session.user.name})
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1 justify-center")}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants({ size: "sm" }), "flex-1 justify-center")}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
