import { useEffect, useState, type CSSProperties } from 'react'
import { services } from '../data/site'
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  CartIcon,
  DesignIcon,
  DesktopIcon,
  HubIcon,
  TuneIcon,
  WebIcon,
} from './Icon'
import { Reveal } from './Reveal'

const icons = {
  web: WebIcon,
  desktop: DesktopIcon,
  design: DesignIcon,
  cart: CartIcon,
  hub: HubIcon,
  tune: TuneIcon,
}

function getCardOffset(index: number, current: number, total: number): number {
  let offset = index - current
  if (offset > total / 2) offset -= total
  if (offset < -total / 2) offset += total
  return offset
}

function cardStyle(offset: number, width: number): CSSProperties {
  const compact = width < 768
  const x1 = width < 768 ? 0 : width < 1024 ? 210 : width < 1280 ? 255 : 320
  const x2 = width < 768 ? 0 : width < 1024 ? 340 : width < 1280 ? 410 : 500
  const rot = compact ? 0 : 20
  const rotFar = compact ? 0 : 30
  const zNear = compact ? 0 : -80
  const zFar = compact ? 0 : -200

  if (offset === 0) {
    return {
      transform: 'translateX(0px) translateZ(60px) rotateY(0deg) scale(1)',
      opacity: 1,
      zIndex: 30,
      pointerEvents: 'auto',
      boxShadow: '0 25px 50px -12px rgba(12, 10, 31, 0.5), 0 0 35px rgba(8, 200, 240, 0.25)',
      borderColor: 'rgba(8, 200, 240, 0.4)',
    }
  }
  if (offset === -1) {
    return {
      transform: `translateX(-${x1}px) translateZ(${zNear}px) rotateY(-${rot}deg) scale(${compact ? 0.94 : 0.86})`,
      opacity: compact ? 0 : 0.75,
      zIndex: compact ? 10 : 20,
      pointerEvents: compact ? 'none' : 'auto',
      boxShadow: '0 15px 30px rgba(0,0,0,0.3)',
      borderColor: 'rgba(255, 255, 255, 0.15)',
    }
  }
  if (offset === 1) {
    return {
      transform: `translateX(${x1}px) translateZ(${zNear}px) rotateY(${rot}deg) scale(${compact ? 0.94 : 0.86})`,
      opacity: compact ? 0 : 0.75,
      zIndex: compact ? 10 : 20,
      pointerEvents: compact ? 'none' : 'auto',
      boxShadow: '0 15px 30px rgba(0,0,0,0.3)',
      borderColor: 'rgba(255, 255, 255, 0.15)',
    }
  }
  if (offset < -1) {
    return {
      transform: `translateX(-${x2}px) translateZ(${zFar}px) rotateY(-${rotFar}deg) scale(0.72)`,
      opacity: 0,
      zIndex: 10,
      pointerEvents: 'none',
      borderColor: 'rgba(255, 255, 255, 0.05)',
    }
  }
  return {
    transform: `translateX(${x2}px) translateZ(${zFar}px) rotateY(${rotFar}deg) scale(0.72)`,
    opacity: 0,
    zIndex: 10,
    pointerEvents: 'none',
    borderColor: 'rgba(255, 255, 255, 0.05)',
  }
}

export function ServicesSection() {
  const [current, setCurrent] = useState(0)
  const [width, setWidth] = useState(1440)
  const total = services.length

  useEffect(() => {
    const update = () => setWidth(window.innerWidth)
    update()
    window.addEventListener('resize', update, { passive: true })
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <section
      className="w-full max-w-full scroll-mt-20 overflow-x-clip border-b border-border-subtle bg-surface-base py-16 sm:py-20 lg:py-24"
      id="services"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 sm:gap-16 sm:px-6 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mb-3 block text-xs font-semibold tracking-wider text-primary uppercase">
            Our Services
          </span>
          <h2 className="font-heading text-3xl leading-tight font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Digital Solutions for Real Business Needs.
          </h2>
          <p className="mx-auto mt-4 text-base leading-relaxed text-text-muted">
            We provide comprehensive design and engineering services to help your business establish
            a strong online presence and streamline operations.
          </p>
        </Reveal>

        <Reveal className="relative w-full overflow-hidden py-4 sm:py-6">
          <div className="service-stage relative flex min-h-[460px] w-full items-center justify-center px-0 sm:min-h-[520px] sm:px-4 lg:min-h-[580px]">
            {services.map((service, index) => {
              const Icon = icons[service.icon]
              const offset = getCardOffset(index, current, total)
              const isCompact = width < 768
              const isInteractive = offset === 0 || (!isCompact && Math.abs(offset) <= 1)
              const isHiddenMobile = index !== current && isCompact

              return (
                <article
                  key={service.id}
                  className="service-card absolute flex h-auto min-h-[420px] w-[min(100%,320px)] cursor-pointer flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-b from-[#1b153b] via-[#13102d] to-[#0b091f] p-6 text-left text-white shadow-2xl transition-[transform,opacity,box-shadow,border-color] duration-500 ease-out select-none sm:min-h-[510px] sm:w-[380px] sm:p-8"
                  style={cardStyle(offset, width)}
                  aria-hidden={isHiddenMobile}
                >
                  <button
                    type="button"
                    className={`absolute inset-0 z-0 rounded-3xl focus-visible:ring-2 focus-visible:ring-cyan-accent/60 focus-visible:outline-none ${isInteractive ? 'cursor-pointer' : 'pointer-events-none'}`}
                    onClick={() => setCurrent(index)}
                    aria-label={`Show ${service.title}`}
                    aria-pressed={index === current}
                    tabIndex={isInteractive ? 0 : -1}
                  />
                  <div className="pointer-events-none relative z-10 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-cyan-accent shadow-inner backdrop-blur-md">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-cyan-accent/30 bg-cyan-accent/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-cyan-accent uppercase">
                      {service.indexLabel}
                    </span>
                  </div>
                  <div className="pointer-events-none relative z-10 my-auto py-4">
                    <h3 className="font-heading mb-3 text-xl leading-snug font-bold tracking-tight text-white sm:text-2xl sm:text-[26px]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed font-normal text-slate-300">
                      {service.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-medium text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pointer-events-none relative z-10 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs font-medium text-slate-400">Client Solutions</span>
                    <a
                      className={`inline-flex items-center gap-1.5 rounded text-xs font-semibold text-cyan-accent transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-accent/60 focus-visible:outline-none ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'}`}
                      href="#contact"
                      tabIndex={isInteractive ? 0 : -1}
                    >
                      Inquire Now <ArrowForwardIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 sm:mt-10 sm:gap-6">
            <button
              type="button"
              aria-label="Previous Service"
              className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-white text-navy shadow-md transition-all duration-200 hover:border-primary/40 hover:shadow-lg active:scale-95"
              onClick={() => setCurrent((value) => (value - 1 + total) % total)}
            >
              <ArrowBackIcon className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
            </button>
            <div className="flex max-w-full flex-wrap items-center justify-center gap-2.5 rounded-full border border-border-subtle bg-white px-4 py-2 shadow-sm">
              {services.map((service, index) => (
                <button
                  type="button"
                  key={service.id}
                  aria-label={`Go to ${service.title}`}
                  className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${index === current ? 'scale-125 bg-primary' : 'bg-slate-300 hover:bg-slate-400'}`}
                  onClick={() => setCurrent(index)}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next Service"
              className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-white text-navy shadow-md transition-all duration-200 hover:border-primary/40 hover:shadow-lg active:scale-95"
              onClick={() => setCurrent((value) => (value + 1) % total)}
            >
              <ArrowForwardIcon className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
