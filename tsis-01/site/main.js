import './styles.css'
import { translations } from './translation.js'

const languageStorageKey = 'portfolio-language'
const supportedLanguages = Object.keys(translations)
const savedLanguage = localStorage.getItem(languageStorageKey)
let currentLanguage = supportedLanguages.includes(savedLanguage) ? savedLanguage : 'en'

const menuToggle = document.querySelector('.menu-toggle')
const siteNav = document.querySelector('#site-nav')
const currentYear = document.querySelector('#current-year')

function text(key) {
  return translations[currentLanguage][key] || translations.en[key]
}

function currentSectionId() {
  const sections = [...document.querySelectorAll('main section[id]')]
  const headerHeight = document.querySelector('.site-header').offsetHeight
  const current = sections.filter((section) => section.getBoundingClientRect().top - headerHeight <= 24).at(-1)
  return current?.id || sections[0]?.id || 'introduction'
}

function updateLanguage(language, shouldRestoreSection = true) {
  const sectionId = shouldRestoreSection ? currentSectionId() : null
  currentLanguage = language
  localStorage.setItem(languageStorageKey, currentLanguage)
  document.documentElement.lang = currentLanguage
  document.title = text('metaTitle')
  document.querySelector('meta[name="description"]').setAttribute('content', text('metaDescription'))

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = text(element.dataset.i18n)
  })
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', text(element.dataset.i18nAriaLabel))
  })
  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    element.setAttribute('title', text(element.dataset.i18nTitle))
  })
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    element.setAttribute('alt', text(element.dataset.i18nAlt))
  })
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === currentLanguage))
  })

  if (sectionId) {
    requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ block: 'start' }))
  }
}

function closeMenu() {
  siteNav.classList.remove('is-open')
  menuToggle.setAttribute('aria-expanded', 'false')
}

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => updateLanguage(button.dataset.lang))
})

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open')
  menuToggle.setAttribute('aria-expanded', String(isOpen))
})

document.querySelectorAll('.site-nav a').forEach((link) => link.addEventListener('click', closeMenu))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu()
})

currentYear.textContent = String(new Date().getFullYear())
updateLanguage(currentLanguage, false)
