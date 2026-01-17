'use client'

import { Button } from "@/components/ui/button"
import Image from "next/image"
import logo from "@/public/logo.png"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const navigate = (path: string) => {
    router.push(path)
    setOpen(false)
  }

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Image
            src={logo}
            alt="Logo"
            className="h-12 w-fit object-contain cursor-pointer"
            onClick={() => router.push("/")}
          />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/deployments")}>
              Deployments
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/ports")}>
              Open Ports
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/packages")}>
              Packages
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/logs")}>
              Logs
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/manual")}>
              User Manual
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {open && (
          <div className="md:hidden border-t py-4 flex flex-col gap-2">
            <Button variant="ghost" className="justify-start" onClick={() => navigate("/deployments")}>
              Deployments
            </Button>
            <Button variant="ghost" className="justify-start" onClick={() => navigate("/ports")}>
              Open Ports
            </Button>
            <Button variant="ghost" className="justify-start" onClick={() => navigate("/packages")}>
              Packages
            </Button>
            <Button variant="ghost" className="justify-start" onClick={() => navigate("/logs")}>
              Logs
            </Button>
            <Button variant="ghost" className="justify-start" onClick={() => navigate("/manual")}>
              User Manual
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
