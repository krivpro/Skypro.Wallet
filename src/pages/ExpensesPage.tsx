import { useState } from 'react'
import { EXPENSE_CATEGORY_OPTIONS } from '../features/expenses/model/categories'
import { DEMO_EXPENSE_ROWS } from '../features/expenses/model/demoData'
import type { ExpenseCategoryOption, ExpenseTableRow } from '../features/expenses/model/types'
import { ExpenseCategoryPicker } from '../features/expenses/ui/ExpenseCategoryPicker'
import { ExpensesTable } from '../features/expenses/ui/ExpensesTable'
import { isValidExpenseAmount, isValidExpenseDate } from '../shared/validation/messages'

export function ExpensesPage() {
  const [rows, setRows] = useState<ExpenseTableRow[]>(DEMO_EXPENSE_ROWS)
  const [description, setDescription] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategoryOption | null>(null)
  const [date, setDate] = useState('')
  const [amount, setAmount] = useState('')
  const [categoryError, setCategoryError] = useState(false)
  const [dateError, setDateError] = useState(false)
  const [amountError, setAmountError] = useState(false)
  const [showSubmitErrors, setShowSubmitErrors] = useState(false)

  const categoryOk = selectedCategory != null
  const dateOk = isValidExpenseDate(date)
  const amountOk = isValidExpenseAmount(amount)
  const formValid = categoryOk && dateOk && amountOk

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const badCategory = !categoryOk
    const badDate = !dateOk
    const badAmount = !amountOk
    if (badCategory || badDate || badAmount) {
      setCategoryError(badCategory)
      setDateError(badDate)
      setAmountError(badAmount)
      setShowSubmitErrors(true)
      return
    }
    setCategoryError(false)
    setDateError(false)
    setAmountError(false)
    setShowSubmitErrors(false)
    const id = `row-${Date.now()}`
    setRows((prev) => [
      ...prev,
      {
        id,
        description: description.trim() || '—',
        category: selectedCategory.label,
        date,
        amount: `${amount.trim()} ₽`,
      },
    ])
    setDescription('')
    setSelectedCategory(null)
    setDate('')
    setAmount('')
  }

  return (
    <div className="content">
      <div className="content__nav-panel">
        <h1 className="title main__title">Мои расходы</h1>
      </div>
      <div className="window window_big">
        <h2 className="title window__title">Таблица расходов</h2>
        <ExpensesTable rows={rows} onDeleteRow={(id) => setRows((prev) => prev.filter((r) => r.id !== id))} />
      </div>
      <div className="window window_small">
        <h2 className="title window__title">Новый расход</h2>
        <form action="#" className="window__form form" onSubmit={handleSubmit}>
          <div className="form__item">
            <h3 className="title form__title">Описание</h3>
            <input
              type="text"
              className="window__input"
              placeholder="Введите описание"
              value={description}
              onChange={(ev) => setDescription(ev.target.value)}
            />
          </div>
          <div className="form__item">
            <h3 className="title form__title">
              Категория
              {categoryError ? <span className="form__title-asterisk">*</span> : null}
            </h3>
            <ExpenseCategoryPicker
              options={EXPENSE_CATEGORY_OPTIONS}
              selectedLabel={selectedCategory?.label ?? null}
              hasError={categoryError}
              onSelect={(c) => {
                setSelectedCategory(c)
                setCategoryError(false)
                setShowSubmitErrors(false)
              }}
            />
          </div>
          <div className="form__item">
            <h3 className="title form__title">
              Дата
              {dateError ? <span className="form__title-asterisk">*</span> : null}
            </h3>
            <input
              type="text"
              className={`window__input${dateError ? ' window__input_error' : ''}`}
              placeholder="Введите дату"
              value={date}
              onChange={(ev) => {
                setDate(ev.target.value)
                setDateError(false)
                setShowSubmitErrors(false)
              }}
            />
          </div>
          <div className="form__item">
            <h3 className="title form__title">
              Сумма
              {amountError ? <span className="form__title-asterisk">*</span> : null}
            </h3>
            <input
              type="text"
              className={`window__input${amountError ? ' window__input_error' : ''}`}
              placeholder="Введите сумму"
              value={amount}
              onChange={(ev) => {
                setAmount(ev.target.value)
                setAmountError(false)
                setShowSubmitErrors(false)
              }}
            />
          </div>
          <button type="submit" className="btn" disabled={showSubmitErrors && !formValid}>
            Добавить новый расход
          </button>
        </form>
      </div>
    </div>
  )
}
