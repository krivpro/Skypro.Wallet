import { DEMO_MONTH_DAY_NUMBERS, DEMO_PLAN_BARS } from '../features/analysis/model/constants'
import { PeriodCalendar } from '../features/analysis/ui/PeriodCalendar'
import type { PeriodCalendarMonth } from '../features/analysis/ui/PeriodCalendar'
import { SpendingCategoryBars } from '../features/analysis/ui/SpendingCategoryBars'

const ANALYSIS_CALENDAR_MONTHS: readonly PeriodCalendarMonth[] = [
  { monthTitle: 'Июль 2024', monthDays: DEMO_MONTH_DAY_NUMBERS },
  { monthTitle: 'Август 2024', monthDays: DEMO_MONTH_DAY_NUMBERS },
  { monthTitle: 'Сентябрь 2024', monthDays: Array.from({ length: 30 }, (_, i) => i + 1) },
]

export function AnalysisPage() {
  return (
    <div className="content">
      <div className="content__nav-panel">
        <h1 className="title main__title">Анализ расходов</h1>
      </div>
      <PeriodCalendar months={ANALYSIS_CALENDAR_MONTHS} />
      <SpendingCategoryBars
        totalTitle="9 581 ₽"
        periodDescription="Расходы за"
        periodDateLabel="10 июля 2024"
        bars={DEMO_PLAN_BARS}
      />
    </div>
  )
}
