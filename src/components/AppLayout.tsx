import React from "react"
import { Link, useLocation } from "react-router-dom"

export default function AppLayout({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[#F8F5F1] text-[#1F2933]">

      {/* Top Nav */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-10 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-semibold tracking-wide">
            <span className="text-[#0F766E]">Contract</span>
            <span className="text-[#D4AF37]">Flow</span>
          </h1>

          <nav className="flex gap-10 text-sm font-medium">
            <Link
              to="/"
              className={`transition hover:text-[#0F766E] ${
                location.pathname === "/" &&
                "text-[#D4AF37] underline underline-offset-8"
              }`}
            >
              Dashboard
            </Link>

            <Link
              to="/blueprints"
              className={`transition hover:text-[#0F766E] ${
                location.pathname === "/blueprints" &&
                "text-[#D4AF37] underline underline-offset-8"
              }`}
            >
              Blueprints
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-[#ECFDF5] to-[#F3E7C3]">
        <div className="max-w-7xl mx-auto px-10 py-20">
          <h2 className="text-5xl font-light tracking-wide leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[#6B7280] mt-5 max-w-2xl leading-relaxed text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-10 pb-28 -mt-14">
        {children}
      </main>
    </div>
  )
}
