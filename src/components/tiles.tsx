import { Download, Monitor } from 'lucide-react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import type { App } from '@/data/apps'
import { colorOfDay } from '@/lib/colors'
import type { Lang, Messages } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const tile = 'relative h-full min-h-34 w-full overflow-hidden rounded-xl p-2.5 sm:p-4 md:min-h-52'

const logoUrl = (app: App) => `${import.meta.env.BASE_URL}logos/${encodeURIComponent(app.logo)}`

/** Links to the release page or, while there is none, explains that the download is not ready. */
function DownloadButton({ app, t }: { app: App; t: Messages }) {
  const [showNotice, setShowNotice] = useState(false)
  const content = (
    <>
      <Download aria-hidden />
      {t.download}
    </>
  )

  if (app.release) {
    return (
      <Button asChild className="mt-6 w-full">
        <a href={app.release} target="_blank" rel="noreferrer" aria-label={t.downloadLabel(app.name)}>
          {content}
        </a>
      </Button>
    )
  }

  return (
    <>
      <Button className="mt-6 w-full" aria-label={t.downloadLabel(app.name)} onClick={() => setShowNotice(true)}>
        {content}
      </Button>
      <p role="status" className="text-body-sm text-ink">
        {showNotice && <span className="mt-3 block rounded-md bg-surface-card px-4 py-3">{t.notAvailable}</span>}
      </p>
    </>
  )
}

/** An app of the challenge: the tile is filled with its color and opens the app details. */
export function AppTile({ app, lang, t }: { app: App; lang: Lang; t: Messages }) {
  const color = colorOfDay(app.day)
  return (
    <Dialog>
      <DialogTrigger asChild>
        <m.button
          type="button"
          className={cn(
            tile,
            color.card,
            'flex cursor-pointer flex-col items-start text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring',
          )}
          variants={{ hover: { y: -6, rotate: -1.5 }, tap: { scale: 0.96 } }}
          whileHover="hover"
          whileTap="tap"
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <span className="text-caption">{t.tileDay(app.day)}</span>
          <m.img
            src={logoUrl(app)}
            alt=""
            width={80}
            height={80}
            className="mt-2 size-12 rounded-lg bg-canvas object-contain p-1.5 md:mt-3 md:size-20 md:p-2"
            variants={{ hover: { scale: 1.12, rotate: 7 } }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          />
          <span className="mt-2 line-clamp-2 text-button leading-tight wrap-anywhere md:mt-auto md:pt-3 md:text-title-md">
            {app.name}
          </span>
          {!app.release && (
            <span className="mt-1.5 rounded-md bg-canvas px-2 py-0.5 text-caption leading-tight text-ink md:mt-2 md:px-3 md:py-1">
              {t.comingSoon}
            </span>
          )}
        </m.button>
      </DialogTrigger>

      <DialogContent closeLabel={t.close}>
        <div className={cn(color.card, 'flex flex-col items-center px-6 pt-6 pb-8')}>
          <p className="text-caption">{t.tileDay(app.day)}</p>
          <img
            src={logoUrl(app)}
            alt=""
            width={112}
            height={112}
            className="mt-4 size-28 rounded-xl bg-canvas object-contain p-3"
          />
        </div>
        <div className="p-6">
          <DialogTitle className="text-display-sm wrap-anywhere text-ink">{app.name}</DialogTitle>
          <DialogDescription className="mt-2 text-body-md text-body">{app.description[lang]}</DialogDescription>
          <p className="mt-4 flex items-start gap-2 text-body-sm text-body">
            <Monitor aria-hidden className="mt-0.5 size-4 shrink-0 text-ink" />
            <span>
              {t.windowsApp} <span className="md:hidden">{t.windowsAppPhone}</span>
            </span>
          </p>
          <DownloadButton app={app} t={t} />
        </div>
      </DialogContent>
    </Dialog>
  )
}

const peekPosition = ['-left-4', 'left-1/4', '-right-4']

/** A day still to come: its future color peeks out from the bottom. Not interactive. */
export function WaitingTile({ day, isToday, t }: { day: number; isToday: boolean; t: Messages }) {
  return (
    <div className={cn(tile, 'group bg-surface-card')}>
      <p className="text-display-sm text-muted md:text-display-md" aria-hidden>
        {day}
      </p>
      {isToday && <p className="mt-1 text-caption text-ink">{t.today}</p>}
      <p className="sr-only">
        {t.tileDay(day)}, {t.waiting}
      </p>
      <div
        aria-hidden
        className={cn(
          'absolute top-full aspect-square w-3/4 rounded-full transition-transform duration-500 ease-bounce',
          colorOfDay(day).bg,
          peekPosition[(day * 2) % 3],
          isToday ? '-translate-y-1/2 group-hover:-translate-y-3/5' : '-translate-y-1/5 group-hover:-translate-y-2/5',
        )}
      />
    </div>
  )
}
