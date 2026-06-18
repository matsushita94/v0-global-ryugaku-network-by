"use client"

import {
  Building2,
  Users,
  GraduationCap,
  CheckCircle,
} from "lucide-react"

import { useLanguage } from "@/components/language-provider"

const iconMap = {
  Building2,
  Users,
  GraduationCap,
  CheckCircle,
}

type AboutFeature = {
  iconName: keyof typeof iconMap
  title: string
  description: string
}

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="bg-white section-spacing">
      <div className="section-container">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-eyebrow">{t.about.eyebrow}</p>

            <h2 className="section-title">
              {t.about.title}
            </h2>

            <p className="section-subtext mt-6">
              {t.about.intro}
            </p>

            <p className="mt-6 text-base leading-8 text-slate-600">
              {t.about.body}
            </p>

            <p className="mt-6 text-base leading-8 text-slate-600">
              {t.about.vision}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {t.about.features.map((feature: AboutFeature) => {
              const Icon = iconMap[feature.iconName]

              return (
                <div key={feature.title} className="premium-card">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
