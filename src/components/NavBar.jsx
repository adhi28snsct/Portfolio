import React from "react"
import { Github, Linkedin, MoveUpRight, Command, LayoutGrid, Cpu, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"

const navLinks = [
  { href: "#projects", label: "Projects", icon: <LayoutGrid className="w-4 h-4" /> },
  { href: "#skills", label: "Stack", icon: <Cpu className="w-4 h-4" /> },
  { href: "#about", label: "About", icon: <User className="w-4 h-4" /> },
]

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <nav className="flex items-center justify-between w-full max-w-5xl h-14 px-4 bg-white/70 backdrop-blur-xl border border-zinc-200/50 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex items-center gap-4">
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900 text-white transition-all group-hover:bg-indigo-600">
              <Command className="w-4 h-4" />
            </div>
            <span className="text-[13px] font-bold tracking-tight text-zinc-900 uppercase hidden sm:block">
              Adhithya A.
            </span>
          </a>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="px-4 py-2 text-[11px] font-bold text-zinc-500 uppercase tracking-widest transition-colors rounded-lg hover:text-zinc-900 hover:bg-zinc-100">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1">
            <Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-400 hover:text-zinc-900 rounded-lg" asChild>
              <a href="https://github.com" target="_blank"><Github className="w-4 h-4" /></a>
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-400 hover:text-zinc-900 rounded-lg" asChild>
              <a href="https://linkedin.com" target="_blank"><Linkedin className="w-4 h-4" /></a>
            </Button>
          </div>
          <Separator orientation="vertical" className="hidden sm:block h-5 bg-zinc-200" />
          <Button asChild className="h-9 px-4 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 transition-all font-bold text-[11px] uppercase tracking-wider">
            <a href="#contact">Connect <MoveUpRight className="ml-1.5 w-3.5 h-3.5" /></a>
          </Button>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="w-9 h-9 text-zinc-900"><Menu className="w-6 h-6" /></Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-white border-zinc-200">
                <SheetHeader><SheetTitle className="text-zinc-400 text-left font-mono text-[10px] uppercase">Menu</SheetTitle></SheetHeader>
                <div className="flex flex-col gap-3 mt-8">
                  {navLinks.map((link) => (
                    <a key={link.href} href={link.href} className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100 hover:bg-zinc-100 transition-all uppercase text-xs font-bold tracking-widest text-zinc-900">
                      {link.icon} {link.label}
                    </a>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  )
}