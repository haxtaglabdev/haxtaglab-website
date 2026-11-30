import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { navLinks } from '../data/site'
import { ArrowForwardIcon, CloseIcon, MenuIcon } from './Icon'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const ids = navLinks.map((link) => link.href.slice(1))
      let current = '#home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 120) {
          current = `#${id}`
        }
      }
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 w-full bg-white transition-[box-shadow] duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-6 lg:px-16">
        <a className="group flex min-w-0 shrink-0 items-center gap-2.5" href="#home">
          <div className="flex h-10 w-auto items-center justify-center">
            <img
              alt="HAXTAGLAB Logo"
              className="h-15 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              src={logo}
            />
          </div>
          <span className="hidden text-[1.25rem] font-bold tracking-tight sm:inline-flex">
            <span className="text-navy">HAXTAG</span>
            <span className="text-primary">LAB</span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 xl:gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className={`relative text-[14px] font-medium whitespace-nowrap transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:text-primary hover:after:w-full ${active === link.href ? 'text-primary after:w-full' : 'text-navy/80'}`}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <a
            className="group hidden items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-cyan-accent px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-md transition-all duration-300 hover:-translate-y-px hover:shadow-lg hover:shadow-primary/25 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none sm:inline-flex lg:px-6"
            href="#contact"
          >
            <span>Discuss a Project</span>
            <ArrowForwardIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-navy transition-colors duration-200 hover:border-primary/30 hover:bg-primary/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-menu bg-white lg:hidden ${open ? 'is-open' : 'pointer-events-none'}`}
        aria-label="Mobile"
        aria-hidden={!open}
      >
        <div className="mobile-menu-inner">
          <div className="flex flex-col gap-3 border-t border-border-subtle px-5 py-4 sm:px-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className={`min-h-11 py-2 text-sm font-medium transition-colors ${active === link.href ? 'text-primary' : 'text-navy/70 hover:text-primary'}`}
                href={link.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
              >
                {link.label}
              </a>
            ))}
            <a
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-cyan-accent px-6 py-3 text-sm font-semibold text-white"
              href="#contact"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span>Discuss a Project</span>
              <ArrowForwardIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
