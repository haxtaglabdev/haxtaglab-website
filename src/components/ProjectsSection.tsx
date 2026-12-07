import { projects } from '../data/site'
import { BrowserFrame } from './BrowserFrame'
import { OpenInNewIcon } from './Icon'
import { Reveal } from './Reveal'

export function ProjectsSection() {
  return (
    <section className="w-full max-w-full scroll-mt-20 overflow-x-clip border-b border-border-subtle bg-white py-16 sm:py-20 lg:py-24" id="projects">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 sm:gap-16 sm:px-6 lg:px-16">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="mb-3 block text-xs font-semibold tracking-wider text-primary uppercase">
            Projects
          </span>
          <h2 className="font-heading text-3xl leading-tight font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Selected Work, Built for Real Needs.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted">
            Explore recent production systems deployed for active businesses, engineered to simplify
            customer interaction and streamline back-office operations.
          </p>
        </Reveal>

        <div className="flex flex-col gap-10 sm:gap-16">
          {projects.map((project, index) => {
            const preview = (
              <div
                className={`media-zoom flex items-center justify-center p-4 sm:p-6 lg:col-span-7 lg:p-10 ${project.panelClass} ${project.layout === 'image-right' ? 'order-1 lg:order-2' : ''}`}
              >
                <div className="w-full overflow-hidden rounded-xl border border-white/20 shadow-xl">
                  <BrowserFrame url={project.urlLabel} trafficLights>
                    <div className="h-56 w-full overflow-hidden bg-slate-900 sm:h-80 lg:h-110">
                      <img
                        alt={project.imageAlt}
                        className="h-full w-full object-cover object-top"
                        decoding={project.id === 'madu' ? 'async' : undefined}
                        height={project.imageHeight}
                        loading={project.id === 'madu' ? 'lazy' : undefined}
                        src={project.image}
                        width={project.imageWidth}
                      />
                    </div>
                  </BrowserFrame>
                </div>
              </div>
            )

            const details = (
              <div
                className={`flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-5 lg:p-12 ${project.layout === 'image-right' ? 'order-2 lg:order-1' : ''}`}
              >
                <div>
                  <span
                    className={`mb-4 inline-block rounded px-3 py-1 text-xs font-semibold tracking-wider uppercase ${project.badgeClass}`}
                  >
                    {project.badge}
                  </span>
                  <h3 className="font-heading text-xl leading-snug font-bold text-navy sm:text-2xl lg:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-text-muted">{project.description}</p>
                  <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 min-[400px]:grid-cols-2">
                    <div>
                      <span className="block text-xs text-text-muted">{project.benefitLabel}</span>
                      <span className="font-heading mt-1 block text-sm font-semibold text-navy">
                        {project.benefit}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-text-muted">{project.experienceLabel}</span>
                      <span className="font-heading mt-1 block text-sm font-semibold text-navy">
                        {project.experience}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 border-t border-border-subtle pt-6">
                  <a
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-px hover:bg-royal focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none sm:w-auto"
                    href={project.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>Visit Live Website</span>
                    <OpenInNewIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            )

            return (
              <Reveal
                as="article"
                key={project.id}
                delay={index * 70}
                className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border-subtle bg-surface-base shadow-sm transition-shadow duration-300 hover:shadow-md lg:grid-cols-12"
              >
                {project.layout === 'image-left' ? (
                  <>
                    {preview}
                    {details}
                  </>
                ) : (
                  <>
                    {details}
                    {preview}
                  </>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
