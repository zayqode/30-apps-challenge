import { Monitor } from 'lucide-react'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useState } from 'react'
import { AppTile, WaitingTile } from '@/components/tiles'
import { Button } from '@/components/ui/button'
import { challenge } from '@/config'
import { apps } from '@/data/apps'
import { colorOfDay } from '@/lib/colors'
import { getStatus } from '@/lib/day'
import { useLang } from '@/lib/i18n'
import { publishedApps } from '@/lib/published'
import { cn } from '@/lib/utils'

const { githubUser, totalDays } = challenge
const days = Array.from({ length: totalDays }, (_, i) => i + 1)
const published = publishedApps(apps)
const appByDay = new Map(apps.map((app) => [app.day, app]))

function useStatus() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(timer)
  }, [])
  return getStatus(now, challenge)
}

export default function App() {
  const { lang, t, toggle, other } = useLang()
  const status = useStatus()
  const today = status.phase === 'running' ? status.day : null
  const statusText =
    status.phase === 'running' ? t.day(status.day, totalDays) : status.phase === 'over' ? t.over(totalDays) : t.soon

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <header className="pt-4 pb-6 md:pt-8 md:pb-12">
            <div className="flex justify-end">
              <Button variant="secondary" lang={other} onClick={toggle}>
                {t.switchLabel}
              </Button>
            </div>
            <h1 className="mt-4 max-w-4xl text-display-md text-balance text-ink md:text-display-xl">{t.title}</h1>
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-ink md:mt-10">
              <p className="text-display-sm">{statusText}</p>
              <p className="text-title-sm">{t.published(published.length)}</p>
            </div>
            <div
              role="progressbar"
              aria-label={t.title}
              aria-valuemin={0}
              aria-valuemax={totalDays}
              aria-valuenow={published.length}
              aria-valuetext={t.published(published.length)}
              className="mt-3 flex gap-0.5 md:gap-1"
            >
              {days.map((n, i) => (
                <span key={n} className="h-4 flex-1 rounded-full bg-surface-strong">
                  {published[i] && (
                    <m.span
                      className={cn('block h-full rounded-full', colorOfDay(published[i].day).bg)}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 16, delay: 0.5 + n * 0.04 }}
                    />
                  )}
                </span>
              ))}
            </div>
            <p className="mt-5 flex items-start gap-2.5 text-body-sm text-body md:text-body-md">
              <Monitor aria-hidden className="mt-0.5 size-5 shrink-0 text-ink" />
              <span>
                <strong className="font-semibold text-ink">{t.windows}</strong>{' '}
                <span className="md:hidden">{t.phone}</span>
              </span>
            </p>
          </header>

          <main className="pb-16 md:pb-24">
            <ol className="grid grid-cols-2 gap-2 min-[350px]:grid-cols-3 md:grid-cols-6 md:gap-4">
              {days.map((day) => {
                const app = appByDay.get(day)
                return (
                  <m.li
                    key={day}
                    initial={{ opacity: 0, scale: 0.6, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 + day * 0.025 }}
                  >
                    {app ? (
                      <AppTile app={app} lang={lang} t={t} />
                    ) : (
                      <WaitingTile day={day} isToday={day === today} t={t} />
                    )}
                  </m.li>
                )
              })}
            </ol>
          </main>
        </div>

        <footer className="bg-surface-soft px-4 py-12 text-center md:py-20">
          <Button asChild variant="secondary">
            <a href={`https://github.com/${githubUser}`} target="_blank" rel="noreferrer">
              {t.profile}
            </a>
          </Button>
        </footer>
      </MotionConfig>
    </LazyMotion>
  )
}
