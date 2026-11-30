// EN/TR switch shared by every page. English is the markup itself; a page sets
// window.I18N = { tr: {key: text}, title: {en, tr} } before loading this file.
// Long legal text uses whole blocks instead: <div data-lang-block="en|tr">.
const COMMON_TR = {
  'nav.features': 'Özellikler', 'nav.download': 'İndir',
  'foot.privacy': 'Gizlilik', 'foot.terms': 'Koşullar', 'foot.contact': 'İletişim',
  'foot.source': 'Kaynak kodu',
  'foot.studio': '<a href="https://onlinecs.org">onlinecs</a> uygulaması · Ayrıca: <a href="https://cork.onlinecs.org">Cork</a>',
}
const page = window.I18N || {}
const TR = { ...COMMON_TR, ...(page.tr || {}) }
const EN = {}
const nodes = () => document.querySelectorAll('[data-i18n],[data-i18n-html]')
for (const el of nodes()) {
  const key = el.dataset.i18n ?? el.dataset.i18nHtml
  EN[key] ??= el.dataset.i18nHtml !== undefined ? el.innerHTML : el.textContent
}
function setLang(lang) {
  const dict = lang === 'tr' ? TR : EN
  for (const el of nodes()) {
    const key = el.dataset.i18n ?? el.dataset.i18nHtml
    if (!(key in dict)) continue
    if (el.dataset.i18nHtml !== undefined) el.innerHTML = dict[key]
    else el.textContent = dict[key]
  }
  for (const block of document.querySelectorAll('[data-lang-block]')) block.hidden = block.dataset.langBlock !== lang
  document.documentElement.lang = lang
  if (page.title) document.title = page.title[lang]
  for (const b of document.querySelectorAll('.lang button')) b.classList.toggle('on', b.dataset.lang === lang)
  try { localStorage.setItem('lang', lang) } catch {}
}
for (const b of document.querySelectorAll('.lang button')) b.addEventListener('click', () => setLang(b.dataset.lang))
let saved = null
try { saved = localStorage.getItem('lang') } catch {}
setLang(saved || ((navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en'))
