"use client"

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import s from "@/components/landing-v2/v2.module.css"

import { AishaLine } from "./aisha"
import x from "./l1.module.css"
import { pillars } from "./pillars-data"

/** Tabbed explorer for the six pillars: pick one, see what it does, its features and what you get. */
export function PillarExplorer() {
  const [id, setId] = useState(pillars[0].id)
  const pillar = pillars.find((item) => item.id === id) ?? pillars[0]
  const index = pillars.indexOf(pillar)

  return (
    <div className={x.pillars}>
      <div className={x.pillarTabs} role="tablist" aria-label="Six career pillars">
        {pillars.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`pillar-tab-${item.id}`}
            aria-selected={item.id === id}
            aria-controls="pillar-panel"
            className={cn(x.pillarTab, item.id === id && x.pillarTabOn)}
            style={item.id === id ? { background: `var(--${item.color})` } : undefined}
            onClick={() => setId(item.id)}
          >
            <span className={x.pillarNum}>0{i + 1}</span>
            <HugeiconsIcon icon={item.icon} size={20} strokeWidth={2} />
            {item.name}
          </button>
        ))}
      </div>

      <div
        id="pillar-panel"
        role="tabpanel"
        aria-labelledby={`pillar-tab-${pillar.id}`}
        className={cn(x.pillarPanel, s[`bg_${pillar.color}`])}
        key={pillar.id}
      >
        <div className={x.pillarMain}>
          <p className={x.pillarStep}>
            Pillar {index + 1} of 6 · {pillar.name}
          </p>
          <h3>{pillar.verb}</h3>
          <p className={x.pillarSummary}>{pillar.summary}</p>
          <div className={x.pillarGet}>
            <small>You get</small>
            <b>{pillar.get}</b>
          </div>
          <AishaLine>{pillar.aisha}</AishaLine>
        </div>
        <ul className={x.pillarFeatures}>
          {pillar.features.map((feature) => (
            <li key={feature.name}>
              <span className={x.featureTick}>
                <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.4} />
              </span>
              <span className={x.featureName}>{feature.name}</span>
              {feature.live ? (
                <span className={s.live}>Live</span>
              ) : (
                <span className={s.soon}>
                  <HugeiconsIcon icon={Clock01Icon} size={13} strokeWidth={2} />
                  Soon
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
