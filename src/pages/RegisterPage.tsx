import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AUTH_FORM_ERROR_MESSAGE, isValidEmail } from '../shared/validation/messages'

export function RegisterPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nameError, setNameError] = useState(false)
  const [emailError, setEmailError] = useState(false)
  const [passwordError, setPasswordError] = useState(false)
  const [showFormError, setShowFormError] = useState(false)

  const isValid =
    name.trim().length >= 2 && isValidEmail(email) && password.trim().length >= 6

  const clearFieldError = (field: 'name' | 'email' | 'password') => {
    setShowFormError(false)
    if (field === 'name') setNameError(false)
    else if (field === 'email') setEmailError(false)
    else setPasswordError(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const badName = name.trim().length < 2
    const badEmail = !isValidEmail(email)
    const badPassword = password.trim().length < 6
    if (badName || badEmail || badPassword) {
      setNameError(badName)
      setEmailError(badEmail)
      setPasswordError(badPassword)
      setShowFormError(true)
      return
    }
    setNameError(false)
    setEmailError(false)
    setPasswordError(false)
    setShowFormError(false)
    navigate('/expenses')
  }

  return (
    <div className="content content_auth">
      <div className="window window_auth">
        <h2 className="title window__title">Регистрация</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className={`window__input-field${nameError ? ' window__input-field_error' : ''}`}>
            <input
              type="text"
              className="window__input-field__control"
              placeholder="Имя"
              value={name}
              onChange={(ev) => {
                setName(ev.target.value)
                clearFieldError('name')
              }}
            />
            {nameError ? <span className="window__input-field__star">*</span> : null}
          </div>
          <div
            className={`window__input-field${emailError ? ' window__input-field_error' : ''}`}
          >
            <input
              type="text"
              className="window__input-field__control"
              placeholder="Эл. почта"
              value={email}
              onChange={(ev) => {
                setEmail(ev.target.value)
                clearFieldError('email')
              }}
            />
            {emailError ? <span className="window__input-field__star">*</span> : null}
          </div>
          <div
            className={`window__input-field${passwordError ? ' window__input-field_error' : ''}`}
          >
            <input
              type="password"
              className="window__input-field__control"
              placeholder="Пароль"
              value={password}
              onChange={(ev) => {
                setPassword(ev.target.value)
                clearFieldError('password')
              }}
            />
            {passwordError ? <span className="window__input-field__star">*</span> : null}
          </div>
          {showFormError ? <p className="auth-form__error">{AUTH_FORM_ERROR_MESSAGE}</p> : null}
          <button
            type="submit"
            className={`window__btn btn auth-form__submit${showFormError ? ' auth-form__submit_after-error' : ''}`}
            disabled={showFormError && !isValid}
          >
            Зарегистрироваться
          </button>
        </form>
        <p className="window__text">Уже есть аккаунт?</p>
        <Link to="/" className="window__link">
          Войдите здесь
        </Link>
      </div>
    </div>
  )
}
