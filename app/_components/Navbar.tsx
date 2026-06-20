"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { site } from "../../content/site"

const links = [
  { href: "/", label: "Inici" },
  { href: "/massatges", label: "Massatges" },
  { href: "/tallers", label: "Tallers" },
  { href: "/sobre-mi", label: "Sobre mi" },
  { href: "/#testimonis", label: "Testimonis" },
  { href: "/#contacte", label: "Contacte" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-beix/95 backdrop-blur-md border-b border-sage/15 shadow-sm shadow-brun/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={site.logo}
            alt={site.name}
            width={44}
            height={44}
            className="rounded-full object-cover ring-2 ring-terracota"
          />
          <span className="font-serif leading-tight hidden sm:block">
            <span className="block text-xl font-semibold uppercase tracking-[0.1em] text-sage-fosc">MARTA</span>
            <span className="block text-base font-light text-brun">Massatges Terapèutics</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-brun-clar">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-brun transition-colors duration-200 tracking-wide"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 bg-sage-fosc text-beix px-5 py-2 rounded-full text-sm hover:bg-brun transition-all duration-300 tracking-wide"
          >
            Reserva
          </a>
        </nav>

        <button
          className="md:hidden text-brun p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <span className="block w-6 h-0.5 bg-brun mb-1.5" />
          <span className="block w-6 h-0.5 bg-brun mb-1.5" />
          <span className="block w-6 h-0.5 bg-brun" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-beix border-t border-sage/15 px-6 py-5 flex flex-col gap-4 text-sm text-brun-clar">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-brun transition-colors tracking-wide"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-sage-fosc text-beix px-4 py-2.5 rounded-full text-center hover:bg-brun transition-all duration-300 tracking-wide mt-1"
          >
            Reserva ara
          </a>
        </div>
      )}
    </header>
  )
}
