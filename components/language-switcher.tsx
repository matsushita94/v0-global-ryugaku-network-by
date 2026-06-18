"use client"

import { Globe2 } from "lucide-react"
import { languages } from "@/lib/i18n"
import { useLanguage } from "@/components/language-provider"

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      className="inline-flex items-center rounded-full border border-white/15 bg-white/10 p-1 text-xs font-semibold backdrop-blur-sm"
      aria-label={t.common.language}
    >
      <Globe2 className="mx-2 h-4 w-4" aria-hidden="true" />
      {languages.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLanguage(item.code)}
          className={`rounded-full px-3 py-1.5 transition ${
            language === item.code
              ? "bg-white text-slate-900 shadow-sm"
              : "text-current hover:bg-white/15"
          }`}
          aria-pressed={language === item.code}
        >
          {item.shortLabel}
        </button>
      ))}
    </div>
  )
}
