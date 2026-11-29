import dinemarkImg from '../assets/dinemark.png'
import maduImg from '../assets/madu-tseylon.png'
import { ArrowForwardIcon } from './Icon'
import { BrowserFrame } from './BrowserFrame'
import { NetworkMeshBackground } from './NetworkMeshBackground'

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function LightningIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  )
}

export function HeroSection() {
  return (
    <section
      className="relative w-full scroll-mt-20 overflow-hidden bg-white"
      id="home"
    >
      {/* Hero background shape */}
      <div className="hero-bg-shape absolute inset-0">
        {/* Base dark navy gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#021041] via-[#071b63] to-[#0a3bba]" />

        {/* Royal blue accent on the right */}
        <div className="absolute top-0 right-0 h-full w-3/5 bg-gradient-to-l from-[#1649d8]/60 via-[#0a4fd4]/30 to-transparent" />

        {/* Cyan highlight overlay */}
        <div className="absolute right-0 bottom-0 h-2/3 w-2/5 bg-gradient-to-tl from-[#08c8f0]/8 via-transparent to-transparent" />

        {/* Bright blue top-right accent */}
        <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-[#1649d8]/30 blur-3xl" />

        {/* Deep glow bottom center */}
        <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#075bff]/20 blur-3xl" />

        {/* Network mesh animation */}
        <NetworkMeshBackground />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-16">
        <div className="grid min-h-[calc(100vh-80px)] grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-6 lg:py-0">
          {/* Left side content */}
          <div className="hero-content-left flex flex-col items-start lg:col-span-6 xl:col-span-6">
            {/* Category badge */}
            <span className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold tracking-[0.15em] text-white/90 uppercase backdrop-blur-sm">
              Digital Studio & Engineering
            </span>

            {/* Main heading */}
            <h1 className="font-heading text-[2.5rem] leading-[1.12] font-bold tracking-tight text-white sm:text-[3rem] lg:text-[3.5rem] xl:text-[3.8rem]">
              Building Digital Products
              <br className="hidden sm:block" />
              {' '}That Move Businesses
              <br className="hidden sm:block" />
              {' '}Forward.
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-[480px] text-[15px] leading-relaxed text-white/70 sm:text-[16px] lg:text-[17px]">
              HAXTAGLAB helps businesses turn ideas into practical digital
              solutions through modern web development, custom software, and
              thoughtfully designed user experiences.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#075bff] to-[#08c8f0] px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-px hover:shadow-xl hover:shadow-primary/40 focus-visible:ring-2 focus-visible:ring-cyan-accent/60 focus-visible:outline-none"
                href="#contact"
              >
                <span>Discuss Your Project</span>
                <ArrowForwardIcon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-6 py-3.5 text-[15px] font-semibold text-white transition-all duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
                href="#projects"
              >
                <span>Explore Our Work</span>
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-14 flex w-full items-start gap-8 border-t border-white/10 pt-8 lg:mt-16">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5">
                  <ShieldCheckIcon className="h-5 w-5 text-white/90" />
                </div>
                <div>
                  <span className="block text-[15px] font-bold text-white">
                    Client-Owned
                  </span>
                  <span className="block text-[12px] leading-snug text-white/55">
                    Transparent codebases &<br />full IP ownership
                  </span>
                </div>
              </div>

              <div className="h-14 w-px bg-white/15" aria-hidden="true" />

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5">
                  <LightningIcon className="h-5 w-5 text-white/90" />
                </div>
                <div>
                  <span className="block text-[15px] font-bold text-white">
                    Production-Ready
                  </span>
                  <span className="block text-[12px] leading-snug text-white/55">
                    Built for stability, usability,<br />and speed
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Floating project cards */}
          <div className="relative flex w-full items-center justify-center lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto w-full max-w-[520px] pb-20 lg:ml-auto lg:pb-10">
              {/* Main card - Dinemark */}
              <div className="hero-card-main relative z-20">
                <BrowserFrame url="dinemark.online" trafficLights>
                  <div className="relative h-56 overflow-hidden bg-slate-100 sm:h-64">
                    <img
                      alt="Dinemark Platform Live Preview"
                      className="h-full w-full object-cover object-top"
                      src={dinemarkImg}
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 bg-white px-4 py-3">
                    <span className="text-[13px] font-semibold text-navy">
                      Dinemark Ordering Platform
                    </span>
                  </div>
                </BrowserFrame>
              </div>

              {/* Secondary card - Madu Tseylon */}
              <div className="hero-card-secondary absolute -right-4 -bottom-6 z-10 hidden w-[80%] sm:block lg:-right-6 lg:-bottom-4">
                <BrowserFrame url="madutseylon.com" compact>
                  <div className="h-36 overflow-hidden bg-slate-100 sm:h-44">
                    <img
                      alt="Madu Tseylon Tours Live Preview"
                      className="h-full w-full object-cover object-top"
                      src={maduImg}
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 bg-white px-3 py-2">
                    <span className="text-[11px] font-semibold text-navy">
                      Madu Tseylon Tourism Website
                    </span>
                  </div>
                </BrowserFrame>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
