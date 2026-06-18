"use client"

import { useLanguage } from "@/components/language-provider"
import type { LocalizedDestination } from "@/lib/i18n"

export function Destinations() {
  const { t } = useLanguage()

  return (
    <section id="destinations" className="bg-slate-50 section-spacing">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">{t.destinations.eyebrow}</p>

          <h2 className="section-title">
            {t.destinations.title}
          </h2>

          <p className="section-subtext mx-auto">
            {t.destinations.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.destinations.items.map((destination: LocalizedDestination) => (
            <div
              key={destination.name}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900">
                  {destination.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {destination.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
