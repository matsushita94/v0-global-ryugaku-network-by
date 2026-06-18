"use client"

import {
  Users,
  Handshake,
  Globe,
  TrendingUp,
} from "lucide-react"

import { useLanguage } from "@/components/language-provider"
import type { LocalizedPartnerBenefit } from "@/lib/i18n"

const iconMap = {
  Users,
  Handshake,
  Globe,
  TrendingUp,
}

export function Partner() {
  const { t } = useLanguage()

  return (
    <section id="partner" className="bg-slate-50 section-spacing">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">{t.partner.eyebrow}</p>

          <h2 className="section-title">
            {t.partner.title}
          </h2>

          <p className="section-subtext mx-auto">
            {t.partner.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {t.partner.benefits.map((benefit: LocalizedPartnerBenefit) => {
            const Icon = iconMap[benefit.iconName as keyof typeof iconMap]

            return (
              <div
                key={benefit.title}
                className="premium-card text-center"
              >
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
