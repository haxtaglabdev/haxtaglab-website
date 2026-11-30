import { useEffect, useState } from 'react'

export function BackToTop() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      if (scrollHeight <= 0) {
        setScrollProgress(0)
        setVisible(false)
        return
      }

      const currentScroll = window.scrollY
      const progress = Math.min(Math.max((currentScroll / scrollHeight) * 100, 0), 100)
      setScrollProgress(progress)
      setVisible(currentScroll > 160)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // Circle radius 20 inside 48x48 box => Circumference = 2 * PI * 20 ≈ 125.66
  const radius = 20
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className={`group fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 select-none hover:scale-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-cyan-accent focus-visible:outline-none sm:right-6 sm:bottom-6 lg:right-8 lg:bottom-8 ${
        visible
          ? 'translate-y-0 opacity-100 shadow-xl shadow-navy/30'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {/* SVG Circular Progress Track & Fill */}
      <svg
        className="absolute inset-0 -rotate-90 transform"
        width="48"
        height="48"
        viewBox="0 0 48 48"
      >
        <defs>
          <linearGradient id="back-to-top-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#075bff" />
            <stop offset="100%" stopColor="#08c8f0" />
          </linearGradient>
        </defs>

        {/* Background track circle */}
        <circle
          cx="24"
          cy="24"
          r={radius}
          className="stroke-navy/20 dark:stroke-white/20"
          strokeWidth="3.5"
          fill="none"
        />

        {/* Dynamic progress fill */}
        <circle
          cx="24"
          cy="24"
          r={radius}
          stroke="url(#back-to-top-gradient)"
          strokeWidth="3.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          className="transition-[stroke-dashoffset] duration-150 ease-out"
        />
      </svg>

      {/* Center Circle Button with Upward Arrow */}
      <div className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full bg-navy text-white shadow-inner transition-all duration-300 group-hover:bg-[#075bff] group-hover:shadow-[0_0_14px_rgba(8,200,240,0.5)]">
        <svg
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </div>
    </button>
  )
}
