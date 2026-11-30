
import { ArrowForwardIcon } from './Icon'
import { NetworkMeshBackground } from './NetworkMeshBackground'

export function HeroSection() {
  return (
    <section
      className="relative w-full scroll-mt-20 overflow-hidden bg-white"
      id="home"
    >
      {/* SVG clip-path definition — smooth Bézier bottom curve */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="hero-curve" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.87 C 0.70,0.97 0.35,0.82 0,0.89 Z" />
          </clipPath>
        </defs>
      </svg>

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
        <div className="grid min-h-[calc(100vh-80px)] grid-cols-1 items-center gap-8 pt-16 pb-[22vh] lg:grid-cols-12 lg:gap-6 lg:pt-24 lg:pb-[26vh]">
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


          </div>
        </div>
      </div>
    </section>
  )
}
