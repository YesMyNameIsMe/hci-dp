import { useState } from 'react'
import { ArrowRightLeft, ChartPie, ChevronRight, Receipt } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { getMonthSpending, monthRange } from '@/data'
import { formatMoney } from '@/lib/format'

const LINKS = [
  {
    href: '#/subscriptions',
    icon: ArrowRightLeft,
    title: 'Subscriptions',
    description: 'Review charges, cancel, or set reminders',
  },
  {
    href: '#/purchases',
    icon: Receipt,
    title: 'Purchases',
    description: 'See everything you’ve spent, day by day',
  },
  {
    href: '#/budget',
    icon: ChartPie,
    title: 'Budgets & Alerts',
    description: 'Set spending limits and get alerts',
  },
]

// Names the comparison period and amount, ex "Up 12% from Nov 1–7 ($412.30)."
function changeText(changePct, lastMonthTotal, now) {
  if (changePct === null) return 'No spending from last month to compare yet.'
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
  const period = `${monthRange(lastMonth, false)} (${formatMoney(lastMonthTotal)})`
  if (changePct === 0) return `Same as ${period}.`
  return `${changePct > 0 ? 'Up' : 'Down'} ${Math.abs(changePct)}% from ${period}.`
}

const linkClass =
  'flex items-center gap-3 px-4 py-3 outline-none transition-colors hover:bg-muted/40 active:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset'

export default function Home() {
  const [now] = useState(() => new Date())
  const { total, lastMonthTotal, changePct } = getMonthSpending(now)

  return (
    <div className="flex min-h-full flex-col px-5 pb-6">
      <h1 className="pt-8 pb-6 text-center font-display text-6xl leading-none text-primary italic">
        Prune
      </h1>

      <Card className="items-center gap-2 bg-secondary py-14 ring-0">
        <p className="text-base text-muted-foreground">Spent so far this month</p>
        <p className="flex items-baseline gap-2">
          <span className="text-6xl font-medium tracking-tight text-primary tabular-nums">
            {formatMoney(total)}
          </span>
        </p>
        <p className="text-sm text-muted-foreground">{monthRange(now)}</p>
      </Card>
      <p className="mt-4 px-4 text-center text-muted-foreground">{changeText(changePct, lastMonthTotal, now)}</p>

      <nav aria-label="Shortcuts" className="mt-auto pt-8">
        <Card className="gap-0 divide-y py-0">
          {LINKS.map(({ href, icon: Icon, title, description }) => (
            <a key={href} href={href} className={linkClass}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-base font-medium">{title}</span>
                <span className="block text-sm text-muted-foreground">{description}</span>
              </div>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </a>
          ))}
        </Card>
      </nav>
    </div>
  )
}
