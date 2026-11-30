import { createJSONEditor } from '/vendor/vanilla-jsoneditor/standalone.js'
import { openCompare } from '/compare.js'
import { ICONS } from '/icons.js'
import { THEMES, SYSTEM_THEME, applyPalette, onSystemChange, resolveTheme } from '/themes.js'

const translations = {
  tr: {
    'common.clear': 'Temizle',
    'common.save': 'Kaydet',
    'common.delete': 'Sil',
    'common.new': 'Yeni',
    'search.placeholder': 'Ara...',
    'search.advanced': 'Nerede aransın',
    'search.scope': 'Ara:',
    'search.fieldName': 'İsim',
    'search.fieldFolder': 'Klasör',
    'search.fieldTag': 'Etiket',
    'sidebar.folders': 'Klasörler',
    'sidebar.tags': 'Etiketler',
    'sidebar.files': 'Dosyalar',
    'sidebar.details': 'Detayları göster',
    'sidebar.selectMode': 'Birden çok seç',
    'sidebar.noFolders': 'Henüz klasör yok',
    'sidebar.noTags': 'Henüz etiket yok',
    'sidebar.dropToFolder': 'Bu klasöre taşımak için bırakın',
    'sidebar.dropToTag': 'Bu etiketi eklemek için bırakın',
    'sidebar.recent': 'Son açılanlar',
    'sidebar.collapseAll': 'Tüm klasörleri kapat',
    'recent.search': 'Son açılanlarda ara...',
    'recent.clear': 'Geçmişi temizle',
    'recent.empty': 'Henüz açılan doküman yok.',
    'recent.noMatch': 'Eşleşen doküman yok.',
    'recent.open': 'Bir editörde açık',
    'tags.toggle': 'Etiketleri göster/gizle',
    'tags.more': '+{count} daha',
    'tags.less': 'Daha az',
    'filters.clearAll': 'Tümünü temizle',
    'filters.remove': 'Filtreyi kaldır',
    'files.empty': 'Henüz doküman yok.',
    'files.emptyHint': 'Bir editöre JSON yazıp kaydedin ya da aşağıdan dosya ekleyin.',
    'files.noMatch': 'Eşleşen doküman yok.',
    'files.dragHint': 'Bir editöre sürükleyerek açın',
    'sort.title': 'Sırala',
    'sort.created': 'En yeni',
    'sort.updated': 'Son düzenlenen',
    'sort.name': 'İsme göre (A–Z)',
    'selection.openNewGroup': 'Yeni grupta aç',
    'selection.cancel': 'Vazgeç',
    'selection.count': '{count} seçili',
    'selection.selectAll': 'Tümünü seç',
    'selection.deselectAll': 'Seçimi kaldır',
    'selection.delete': 'Sil ({count})',
    'selection.confirmDelete': '{count} doküman kalıcı olarak silinecek. Emin misiniz?',
    'selection.deleted': '{count} doküman silindi',
    'tabs.group': 'Grup {n}',
    'tabs.close': 'Grubu kapat',
    'tabs.newTitle': 'Yeni grup aç',
    'toolbar.toggleSidebar': 'Kenar çubuğunu gizle/göster (Ctrl+B)',
    'toolbar.addPane': 'Editör ekle',
    'toolbar.compare': 'Karşılaştır',
    'toolbar.removePane': 'Editör kaldır',
    'toolbar.removePaneMenu': 'Kaldırılacak editörleri seç',
    'toolbar.theme': 'Tema',
    'toolbar.settings': 'Ayarlar',
    'toolbar.language': 'Dil',
    'toolbar.langToggle': 'Dili değiştir',
    'theme.system': 'Sistem',
    'theme.auto': 'Otomatik',
    'theme.light': 'Açık',
    'theme.dark': 'Koyu',
    'pane.title': 'Editör {n}',
    'pane.untitled': 'Adsız',
    'pane.newTitle': 'Yeni (boş) belge',
    'pane.dropHint': 'Bu editörde aç',
    'pane.splitterTitle': 'Genişliği ayarlamak için sürükleyin · eşitlemek için çift tıklayın',
    'doc.export': 'JSON dosyası olarak kaydet',
    'pane.exportTitle': 'Ekrandakini .json dosyasına kaydet',
    'pane.saveTitle': 'Kaydet (Ctrl+S)',
    'pane.deleteTitle': 'Belgeyi sil',
    'status.exported': 'Dosyaya kaydedildi',
    'export.failed': 'Kaydedilemedi: {error}',
    'zoom.in': 'Yazı boyutunu büyült (Ctrl + tekerlek)',
    'zoom.out': 'Yazı boyutunu küçült (Ctrl + tekerlek)',
    'zoom.reset': 'Yazı boyutunu varsayılana döndür',
    'pane.closeTitle': 'Editörü kapat',
    'pane.openLeft': 'Soldakinde aç',
    'pane.openRight': 'Sağdakinde aç',
    'pane.openIn': "Editör {n}'de aç",
    'pane.openNew': 'Yeni editörde aç',
    'field.namePlaceholder': 'İsim',
    'field.folderPlaceholder': 'Klasör (örn. work/api)',
    'field.tagsPlaceholder': 'Etiketler (virgülle ayırın)',
    'field.rename': 'Yeniden adlandır (F2)',
    'field.noFolder': 'Klasör yok',
    'field.changeFolder': 'Klasörü değiştir · Ctrl+tık: listede filtrele',
    'field.searchFolder': 'Klasör ara veya yeni yaz (a/b)…',
    'field.newFolder': 'Yeni klasör: {name}',
    'field.addTag': 'etiket',
    'field.tagInput': 'etiket…',
    'field.newTag': 'Yeni etiket: #{name}',
    'field.removeTag': 'Etiketi kaldır',
    'field.filterTag': 'Listede bu etikete göre filtrele',
    'status.unsaved': 'Kaydedilmemiş değişiklikler',
    'status.nameRequired': 'İsim gerekli',
    'status.saveError': 'Kaydetme hatası',
    'status.saved': 'Kaydedildi',
    'status.deleted': 'Belge silindi',
    'toast.saved': '"{name}" kaydedildi',
    'toast.moved': '"{name}" → {folder}',
    'toast.tagged': '"{name}" için #{tag} eklendi',
    'doc.preview': 'Önizle / Düzenle',
    'doc.openRight': 'Sağda yeni editörde aç',
    'doc.closeOpen': 'Açık editörü kapat',
    'doc.delete': 'Sil',
    'doc.confirmDeleteGeneric': 'Bu belgeyi silmek istediğinize emin misiniz?',
    'doc.confirmDeleteNamed': '"{name}" belgesini silmek istediğinize emin misiniz?',
    'modal.title': 'Önizleme / Düzenle',
  },
  en: {
    'common.clear': 'Clear',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.new': 'New',
    'search.placeholder': 'Search...',
    'search.advanced': 'Search in…',
    'search.scope': 'Search in:',
    'search.fieldName': 'Name',
    'search.fieldFolder': 'Folder',
    'search.fieldTag': 'Tag',
    'sidebar.folders': 'Folders',
    'sidebar.tags': 'Tags',
    'sidebar.files': 'Files',
    'sidebar.details': 'Show details',
    'sidebar.selectMode': 'Select several',
    'sidebar.noFolders': 'No folders yet',
    'sidebar.noTags': 'No tags yet',
    'sidebar.dropToFolder': 'Drop to move into this folder',
    'sidebar.dropToTag': 'Drop to add this tag',
    'sidebar.recent': 'Recent',
    'sidebar.collapseAll': 'Collapse all folders',
    'recent.search': 'Search recent...',
    'recent.clear': 'Clear history',
    'recent.empty': 'Nothing opened yet.',
    'recent.noMatch': 'No documents match.',
    'recent.open': 'Open in an editor',
    'tags.toggle': 'Show/hide tags',
    'tags.more': '+{count} more',
    'tags.less': 'Show less',
    'filters.clearAll': 'Clear all',
    'filters.remove': 'Remove filter',
    'files.empty': 'No documents yet.',
    'files.emptyHint': 'Write some JSON in an editor and save it, or add files below.',
    'files.noMatch': 'No documents match.',
    'files.dragHint': 'Drag onto an editor to open it there',
    'sort.title': 'Sort',
    'sort.created': 'Newest first',
    'sort.updated': 'Recently edited',
    'sort.name': 'Name (A–Z)',
    'selection.openNewGroup': 'Open in new group',
    'selection.cancel': 'Cancel',
    'selection.count': '{count} selected',
    'selection.selectAll': 'Select all',
    'selection.deselectAll': 'Deselect all',
    'selection.delete': 'Delete ({count})',
    'selection.confirmDelete': 'Permanently delete {count} documents? This cannot be undone.',
    'selection.deleted': '{count} documents deleted',
    'tabs.group': 'Group {n}',
    'tabs.close': 'Close group',
    'tabs.newTitle': 'Open a new group',
    'toolbar.toggleSidebar': 'Show/hide sidebar (Ctrl+B)',
    'toolbar.addPane': 'Add editor',
    'toolbar.compare': 'Compare',
    'toolbar.removePane': 'Remove editor',
    'toolbar.removePaneMenu': 'Select editors to remove',
    'toolbar.theme': 'Theme',
    'toolbar.settings': 'Settings',
    'toolbar.language': 'Language',
    'toolbar.langToggle': 'Switch language',
    'theme.system': 'System',
    'theme.auto': 'Automatic',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'pane.title': 'Editor {n}',
    'pane.untitled': 'Untitled',
    'pane.newTitle': 'New (blank) document',
    'pane.dropHint': 'Open in this editor',
    'pane.splitterTitle': 'Drag to resize · double-click to even out',
    'doc.export': 'Save as a .json file',
    'pane.exportTitle': 'Save what is on screen as a .json file',
    'pane.saveTitle': 'Save (Ctrl+S)',
    'pane.deleteTitle': 'Delete document',
    'status.exported': 'Saved to file',
    'export.failed': 'Could not save: {error}',
    'zoom.in': 'Larger editor font (Ctrl + wheel)',
    'zoom.out': 'Smaller editor font (Ctrl + wheel)',
    'zoom.reset': 'Reset editor font to the default',
    'pane.closeTitle': 'Close editor',
    'pane.openLeft': 'Open on left',
    'pane.openRight': 'Open on right',
    'pane.openIn': 'Open in Editor {n}',
    'pane.openNew': 'Open in a new editor',
    'field.namePlaceholder': 'Name',
    'field.folderPlaceholder': 'Folder (e.g. work/api)',
    'field.tagsPlaceholder': 'Tags (comma-separated)',
    'field.rename': 'Rename (F2)',
    'field.noFolder': 'No folder',
    'field.changeFolder': 'Change folder · Ctrl+click: filter the list',
    'field.searchFolder': 'Search or type a new folder (a/b)…',
    'field.newFolder': 'New folder: {name}',
    'field.addTag': 'tag',
    'field.tagInput': 'tag…',
    'field.newTag': 'New tag: #{name}',
    'field.removeTag': 'Remove tag',
    'field.filterTag': 'Filter the list by this tag',
    'status.unsaved': 'Unsaved changes',
    'status.nameRequired': 'Name is required',
    'status.saveError': 'Save error',
    'status.saved': 'Saved',
    'status.deleted': 'Document deleted',
    'toast.saved': 'Saved "{name}"',
    'toast.moved': '"{name}" → {folder}',
    'toast.tagged': 'Tagged "{name}" with #{tag}',
    'doc.preview': 'Preview / Edit',
    'doc.openRight': 'Open in new editor on the right',
    'doc.closeOpen': 'Close open editor',
    'doc.delete': 'Delete',
    'doc.confirmDeleteGeneric': 'Are you sure you want to delete this document?',
    'doc.confirmDeleteNamed': 'Are you sure you want to delete "{name}"?',
    'modal.title': 'Preview / Edit',
  },
}

let lang = localStorage.getItem('lang') === 'tr' ? 'tr' : 'en'

function t(key, params) {
  let str = translations[lang][key] ?? key
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      str = str.replace(`{${k}}`, v)
    }
  }
  return str
}

function applyI18n(scope = document) {
  scope.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n)
  })
  scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder)
  })
  scope.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle)
  })
}

/** Fills every `[data-icon]` placeholder with its SVG. */
function hydrateIcons(scope = document) {
  scope.querySelectorAll('[data-icon]').forEach((el) => {
    if (!el.firstElementChild) el.innerHTML = ICONS[el.dataset.icon] ?? ''
  })
}

function readJsonSetting(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

const state = {
  search: '',
  // Tags ticked in the strip: the tree keeps documents carrying ANY of them.
  tags: new Set(),
  searchFields: ['name', 'folder', 'tag'],
}

const $ = (id) => document.getElementById(id)
const appEl = document.querySelector('.app')
const sidebarBodyEl = document.querySelector('.sidebar-body')
const searchInput = $('search')
const advancedSearchBtn = $('advanced-search-btn')
const advancedSearchEl = $('advanced-search')
const searchFieldNameCheckbox = $('search-field-name')
const searchFieldFolderCheckbox = $('search-field-folder')
const searchFieldTagCheckbox = $('search-field-tag')
const detailsToggleBtn = $('details-toggle-btn')
const selectModeBtn = $('select-mode-btn')
const sortBtn = $('sort-btn')
const docListEl = $('doc-list')
const fileCountEl = $('file-count')
const tagListEl = $('tag-list')
const tagCountEl = $('tag-count')
const collapseAllBtn = $('collapse-all-btn')
const recentListEl = $('recent-list')
const recentSearchInput = $('recent-search')
const recentCountEl = $('recent-count')
const clearRecentBtn = $('clear-recent-btn')
const tagStripEl = $('tag-strip')
const activeFiltersEl = $('active-filters')
const filesScrollEl = $('files-scroll')
const panesContainer = $('panes-container')
const groupTabsEl = $('group-tabs')
const addPaneBtn = $('add-pane-btn')
const compareBtn = $('compare-btn')
const removePaneBtn = $('remove-pane-btn')
const removePaneMenuBtn = $('remove-pane-menu-btn')
const toggleSidebarBtn = $('toggle-sidebar-btn')
const themeBtn = $('theme-btn')
const themeBtnLabel = $('theme-btn-label')
const langToggleBtn = $('lang-toggle-btn')
const langLabel = $('lang-label')
const selectionBarEl = $('selection-bar')
const selectionCountEl = $('selection-count')
const openNewWindowBtn = $('open-new-window-btn')
const clearSelectionBtn = $('clear-selection-btn')
const selectAllBtn = $('select-all-btn')
const deleteSelectedBtn = $('delete-selected-btn')
const selectionOpenListEl = $('selection-open-list')

const previewModalEl = $('preview-modal')
const previewNameInput = $('preview-name')
const previewFolderInput = $('preview-folder')
const previewTagsInput = $('preview-tags')
const previewStatusEl = $('preview-status')
const previewSaveBtn = $('preview-save-btn')
const previewCloseBtn = $('preview-close-btn')

// A group is one browser-style tab: its own set of panes in its own
// container. `panes` always aliases the active group's array, so every
// pane function below keeps working on the group the user is looking at.
// It is only ever mutated in place — never reassigned — or the alias breaks.
const groups = []
let activeGroupIndex = 0
let panes = []
const selectedPanesForRemoval = new Set()
let previewEditor = null
let previewDocId = null
const selectedDocIds = new Set()
const selectedDocNames = new Map()
let knownFolders = []
let knownTags = []
let allDocs = []
let selectMode = false
let showDetails = localStorage.getItem('showDetails') === '1'
let sortOrder = localStorage.getItem('sortOrder') || 'created'
let recentDocs = readJsonSetting('recentDocs', [])
let recentSearch = ''
let sideTab = localStorage.getItem('sideTab') === 'recent' ? 'recent' : 'files'
let tagsShowAll = false
const TAG_CHIP_ROWS = 2
let lastFocusedPane = null
const collapsedSections = new Set(readJsonSetting('collapsedSections', []))
const collapsedFolders = new Set(readJsonSetting('collapsedFolders', []))

// Drag payload type for a document dragged out of the sidebar list.
const DOC_MIME = 'application/x-nookjson-doc'
const RECENT_LIMIT = 50

function escapeHtml(str) {
  const div = document.createElement('div')
  div.textContent = str
  return div.innerHTML
}

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function relativeTime(iso) {
  if (!iso) return ''
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' })
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit)
  }
  return rtf.format(0, 'second')
}

// --- Toasts ---

const toastHost = document.createElement('div')
toastHost.className = 'toast-host'
document.body.appendChild(toastHost)

function showToast(message, icon = 'check') {
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.innerHTML = `${ICONS[icon] ?? ''}<span></span>`
  toast.querySelector('span').textContent = message
  toastHost.appendChild(toast)
  setTimeout(() => toast.remove(), 2400)
}

// --- Popovers ---
// One floating menu at a time, positioned against its anchor in viewport
// coordinates so no scrolling or clipping ancestor can cut it off.

let activePopup = null

function closePopup() {
  if (!activePopup) return
  activePopup.el.remove()
  activePopup.anchor?.classList.remove('active')
  activePopup.onClose?.()
  activePopup = null
}

function showPopup(el, anchor, { align = 'start', onClose, at } = {}) {
  closePopup()
  el.classList.add('menu')
  el.style.position = 'fixed'
  el.addEventListener('click', (event) => event.stopPropagation())
  el.addEventListener('mousedown', (event) => event.stopPropagation())
  document.body.appendChild(el)

  const rect = at ?? anchor.getBoundingClientRect()
  const { width, height } = el.getBoundingClientRect()
  let left = align === 'end' ? rect.right - width : rect.left
  let top = rect.bottom + 4
  if (top + height > window.innerHeight - 8) top = Math.max(8, rect.top - height - 4)
  left = Math.min(Math.max(8, left), window.innerWidth - width - 8)
  el.style.left = `${left}px`
  el.style.top = `${top}px`

  anchor?.classList.add('active')
  activePopup = { el, anchor, onClose }
  return el
}

document.addEventListener('mousedown', (event) => {
  if (activePopup && !activePopup.anchor?.contains(event.target)) closePopup()
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePopup()
})
window.addEventListener('resize', closePopup)
window.addEventListener('blur', closePopup)

function menuItem({ icon, label, hint, danger, checked, onClick }) {
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'menu-item' + (danger ? ' danger' : '') + (checked ? ' checked' : '')
  btn.innerHTML = `${icon ? ICONS[icon] : ''}<span class="menu-item-text"><span class="menu-item-label"></span></span>`
  btn.querySelector('.menu-item-label').textContent = label
  if (hint) {
    const hintEl = document.createElement('span')
    hintEl.className = 'menu-item-hint'
    hintEl.textContent = hint
    btn.querySelector('.menu-item-text').appendChild(hintEl)
  }
  btn.addEventListener('click', () => {
    closePopup()
    onClick()
  })
  return btn
}

// --- Theme ---

let themeChoice = localStorage.getItem('theme') || SYSTEM_THEME

function applyTheme() {
  const theme = resolveTheme(themeChoice)
  applyPalette(theme)
  themeBtnLabel.textContent = themeChoice === SYSTEM_THEME ? t('theme.system') : theme.name
}

onSystemChange(() => {
  if (themeChoice === SYSTEM_THEME) applyTheme()
})

function themePreview(theme) {
  return `
    <div class="theme-preview" style="background:${theme.bg}">
      <div class="theme-preview-side" style="background:${theme.surface};border-right:1px solid ${theme.border}">
        <i style="background:${theme.accent};width:70%"></i>
        <i style="background:${theme.muted};opacity:.5"></i>
        <i style="background:${theme.muted};opacity:.5;width:80%"></i>
      </div>
      <div class="theme-preview-main">
        <i style="background:${theme.key};width:45%"></i>
        <i style="background:${theme.str};width:75%"></i>
        <i style="background:${theme.num};width:35%"></i>
      </div>
    </div>`
}

function themeCard(id, name, previewHtml, icon) {
  const card = document.createElement('button')
  card.type = 'button'
  card.className = 'theme-card' + (themeChoice === id ? ' active' : '')
  card.innerHTML = `${previewHtml}<span class="theme-card-name">${icon ? ICONS[icon] : ''}<span></span></span>`
  card.querySelector('.theme-card-name span').textContent = name
  card.addEventListener('click', () => {
    themeChoice = id
    localStorage.setItem('theme', themeChoice)
    applyTheme()
    card
      .closest('.theme-menu')
      .querySelectorAll('.theme-card')
      .forEach((el) => el.classList.toggle('active', el === card))
  })
  // Hovering previews the theme live; leaving the menu puts the choice back.
  card.addEventListener('mouseenter', () => applyPalette(resolveTheme(id)))
  return card
}

function showThemeMenu() {
  const el = document.createElement('div')
  el.className = 'theme-menu'

  const section = (labelKey, cards) => {
    const label = document.createElement('div')
    label.className = 'menu-label'
    label.textContent = t(labelKey)
    const grid = document.createElement('div')
    grid.className = 'theme-grid'
    cards.forEach((card) => grid.appendChild(card))
    el.append(label, grid)
  }

  const light = resolveTheme('light')
  const dark = resolveTheme('dark')
  const systemPreview = `
    <div class="theme-preview-system">
      <div style="background:linear-gradient(90deg, ${light.surface} 0 30%, ${light.bg} 30%)"></div>
      <div style="background:linear-gradient(90deg, ${dark.surface} 0 30%, ${dark.bg} 30%)"></div>
    </div>`
  section('theme.auto', [themeCard(SYSTEM_THEME, t('theme.system'), systemPreview, 'monitor')])
  section(
    'theme.light',
    THEMES.filter((theme) => theme.mode === 'light').map((theme) => themeCard(theme.id, theme.name, themePreview(theme))),
  )
  section(
    'theme.dark',
    THEMES.filter((theme) => theme.mode === 'dark').map((theme) => themeCard(theme.id, theme.name, themePreview(theme))),
  )
  el.addEventListener('mouseleave', applyTheme)

  // The theme button sits inside the settings menu, which closes on click, so
  // the grid opens under the gear button instead. No anchor: any press
  // outside the grid, the gear included, closes it.
  const at = $('settings-btn').getBoundingClientRect()
  showPopup(el, null, { align: 'end', at, onClose: applyTheme })
}

themeBtn.addEventListener('click', () => showThemeMenu())

// --- Language ---

function setLang(newLang) {
  lang = newLang
  localStorage.setItem('lang', lang)
  document.documentElement.lang = lang
  langLabel.textContent = lang === 'tr' ? 'Türkçe' : 'English'
  applyI18n(document)
  applyTheme()
  renumberPanes()
  renderGroupTabs()
  panes.forEach((pane) => pane.refreshFieldDisplays())
  refreshFilters()
  refreshList()
  updateSelectionBar()
}

langToggleBtn.addEventListener('click', () => {
  setLang(lang === 'tr' ? 'en' : 'tr')
})

// --- Sidebar shell: collapse, sections ---

function setSidebarCollapsed(collapsed) {
  appEl.classList.toggle('sidebar-collapsed', collapsed)
  localStorage.setItem('sidebarCollapsed', collapsed ? '1' : '0')
}

toggleSidebarBtn.addEventListener('click', () => {
  setSidebarCollapsed(!appEl.classList.contains('sidebar-collapsed'))
})
setSidebarCollapsed(localStorage.getItem('sidebarCollapsed') === '1')

document.querySelectorAll('.side-section').forEach((section) => {
  const name = section.dataset.section
  section.classList.toggle('collapsed', collapsedSections.has(name))
  section.querySelector('.side-section-toggle').addEventListener('click', () => {
    const collapsed = section.classList.toggle('collapsed')
    if (collapsed) collapsedSections.add(name)
    else collapsedSections.delete(name)
    localStorage.setItem('collapsedSections', JSON.stringify([...collapsedSections]))
  })
})

function setSideTab(tab) {
  sideTab = tab
  localStorage.setItem('sideTab', tab)
  document.querySelectorAll('.side-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab))
  document.querySelectorAll('.side-panel').forEach((panel) => panel.classList.toggle('hidden', panel.dataset.panel !== tab))
}

document.querySelectorAll('.side-tab').forEach((btn) => {
  btn.addEventListener('click', () => setSideTab(btn.dataset.tab))
})
setSideTab(sideTab)

// --- Autocomplete + editable fields ---

function attachAutocomplete(input, getOptions, { multi = false, icon = '' } = {}) {
  let dropdown = null

  function closeDropdown() {
    if (dropdown) {
      dropdown.remove()
      dropdown = null
    }
  }

  function currentQuery() {
    if (!multi) return input.value
    const parts = input.value.split(',')
    return parts[parts.length - 1].trim()
  }

  function applySelection(value) {
    if (!multi) {
      input.value = value
    } else {
      const parts = input.value.split(',')
      parts[parts.length - 1] = ` ${value}`
      input.value = `${parts.join(',').trim()}, `
    }
    input.dispatchEvent(new Event('input'))
    closeDropdown()
    input.focus()
  }

  function renderDropdown() {
    closeDropdown()
    const query = currentQuery().toLowerCase()
    if (!query) return
    const options = getOptions().filter((o) => o.toLowerCase().includes(query))
    if (options.length === 0) return

    dropdown = document.createElement('div')
    dropdown.className = 'autocomplete-dropdown'
    const rect = input.getBoundingClientRect()
    dropdown.style.left = `${rect.left - 4}px`
    dropdown.style.top = `${rect.bottom + 6}px`
    dropdown.style.width = `${Math.max(rect.width + 8, 180)}px`

    for (const option of options) {
      const item = document.createElement('div')
      item.className = 'autocomplete-item'
      item.innerHTML = `${icon ? ICONS[icon] : ''}<span></span>`
      item.querySelector('span').textContent = option
      item.addEventListener('mousedown', (e) => {
        e.preventDefault()
        applySelection(option)
      })
      dropdown.appendChild(item)
    }
    document.body.appendChild(dropdown)
  }

  input.addEventListener('input', (event) => {
    if (event.isTrusted) renderDropdown()
  })
  input.addEventListener('focus', renderDropdown)
  input.addEventListener('blur', () => setTimeout(closeDropdown, 150))
}

// --- Pane meta: inline name, folder picker, tag chips ---
// The pane keeps plain <input> elements as the source of truth for name,
// folder and tags (save, export and the tab labels all read `.value`); the
// controls below display those values and write back to them.

function parseTags(value) {
  return [...new Set(value.split(',').map((tag) => tag.trim()).filter(Boolean))]
}

// Every folder path, parents of nested ones included, so "work" can be
// picked even when only "work/ci" holds documents.
function allFolderPaths() {
  const paths = new Set()
  for (const folder of knownFolders) {
    const parts = folder.split('/')
    for (let i = 1; i <= parts.length; i++) paths.add(parts.slice(0, i).join('/'))
  }
  return [...paths].sort((a, b) => a.localeCompare(b))
}

function tagCount(tag) {
  return allDocs.filter((doc) => doc.tags.includes(tag)).length
}

// A list whose highlighted row follows the arrow keys and the mouse without
// being rebuilt — rebuilding under the pointer would swallow the click.
function pickerList(listEl, items, active, renderItem, onPick) {
  const rows = items.map((item, n) => {
    const row = renderItem(item)
    row.type = 'button'
    row.addEventListener('mousedown', (event) => event.preventDefault())
    row.addEventListener('mousemove', () => api.setActive(n))
    row.addEventListener('click', () => onPick(item))
    return row
  })
  listEl.replaceChildren(...rows)
  const api = {
    active,
    // -1 is "nothing highlighted": the tag input starts there so Enter adds
    // what was typed until an arrow key picks a suggestion.
    setActive(n) {
      api.active = Math.max(-1, Math.min(rows.length - 1, n))
      rows.forEach((row, i) => row.classList.toggle('active', i === api.active))
      rows[api.active]?.scrollIntoView({ block: 'nearest' })
    },
  }
  api.setActive(active)
  return api
}

function attachNameEditor(pane) {
  const input = pane.nameInput
  const text = pane.titleTextEl
  let before = ''

  function start() {
    if (!input.classList.contains('hidden')) return
    before = input.value
    text.classList.add('hidden')
    input.classList.remove('hidden')
    input.focus()
    input.select()
  }
  function finish(keep) {
    if (input.classList.contains('hidden')) return
    if (!keep) input.value = before
    input.value = input.value.trim()
    input.classList.add('hidden')
    text.classList.remove('hidden')
    if (input.value !== before) setPaneDirty(pane, true)
    else refreshPaneTitle(pane)
    renderGroupTabs()
  }

  text.addEventListener('click', start)
  input.addEventListener('input', () => renderGroupTabs())
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') finish(true)
    if (event.key === 'Escape') finish(false)
  })
  input.addEventListener('blur', () => finish(true))
  pane.root.addEventListener('keydown', (event) => {
    if (event.key === 'F2') {
      event.preventDefault()
      start()
    }
  })
  pane.editName = start
}

function refreshFolderChip(pane) {
  const folder = pane.folderInput.value.trim()
  const chip = pane.folderChip
  chip.classList.toggle('empty', !folder)
  chip.innerHTML = `${ICONS.folder}<span class="pane-folder-text"></span>${ICONS.caretDown}`
  chip.querySelector('.pane-folder-text').textContent = folder || t('field.noFolder')
  chip.title = t('field.changeFolder')
}

function showFolderPicker(pane) {
  const current = pane.folderInput.value.trim()
  const el = document.createElement('div')
  el.className = 'folder-picker'
  const search = document.createElement('input')
  search.className = 'folder-picker-search'
  search.placeholder = t('field.searchFolder')
  const listEl = document.createElement('div')
  listEl.className = 'folder-picker-list'
  el.append(search, listEl)

  let items = []
  let list = null

  function pick(item) {
    closePopup()
    if (item.path !== current) {
      pane.folderInput.value = item.path
      setPaneDirty(pane, true)
    }
    refreshFolderChip(pane)
    pane.folderChip.focus()
  }

  function draw() {
    const raw = search.value.trim().replace(/\/{2,}/g, '/').replace(/^\/+|\/+$/g, '')
    const query = raw.toLowerCase()
    const paths = allFolderPaths()
    items = [{ path: '' }, ...paths.map((path) => ({ path }))].filter(
      (item) => !query || item.path.toLowerCase().includes(query),
    )
    if (raw && !paths.some((path) => path.toLowerCase() === query)) items.push({ path: raw, create: true })
    const currentIndex = items.findIndex((item) => !item.create && item.path === current)
    list = pickerList(listEl, items, query ? 0 : Math.max(0, currentIndex), renderItem, pick)
  }

  function renderItem(item) {
    const row = document.createElement('button')
    row.className = 'menu-item folder-picker-item'
    const label = document.createElement('span')
    label.className = 'folder-picker-label'
    if (item.create) {
      row.classList.add('create')
      label.textContent = t('field.newFolder', { name: item.path })
      row.innerHTML = ICONS.plus
      row.append(label)
      return row
    }
    if (!item.path) {
      row.classList.add('none')
      label.textContent = t('field.noFolder')
      row.innerHTML = ICONS.minus
    } else {
      const parts = item.path.split('/')
      row.style.paddingLeft = `${9 + (parts.length - 1) * 14}px`
      label.textContent = parts[parts.length - 1]
      row.title = item.path
      row.innerHTML = ICONS.folder
    }
    row.append(label)
    if (item.path === current) {
      row.classList.add('checked')
      row.insertAdjacentHTML('beforeend', ICONS.check)
    } else if (item.path) {
      const count = document.createElement('span')
      count.className = 'count-badge'
      count.textContent = folderCount(item.path)
      row.append(count)
    }
    return row
  }

  search.addEventListener('input', draw)
  search.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      list.setActive(list.active + (event.key === 'ArrowDown' ? 1 : -1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (items[list.active]) pick(items[list.active])
    }
  })

  draw()
  showPopup(el, pane.folderChip)
  list.setActive(list.active)
  search.focus()
}

function setPaneTags(pane, tags) {
  pane.tagsInput.value = tags.join(', ')
  setPaneDirty(pane, true)
}

function renderPaneTags(pane) {
  const tags = parseTags(pane.tagsInput.value)
  const chips = tags.map((tag) => {
    const chip = document.createElement('span')
    chip.className = 'pane-tag'
    chip.title = t('field.filterTag')
    const label = document.createElement('span')
    label.textContent = tag
    const remove = document.createElement('button')
    remove.type = 'button'
    remove.className = 'pane-tag-remove'
    remove.innerHTML = ICONS.close
    remove.title = t('field.removeTag')
    remove.addEventListener('click', (event) => {
      event.stopPropagation()
      setPaneTags(pane, tags.filter((other) => other !== tag))
      renderPaneTags(pane)
    })
    chip.addEventListener('click', () => revealTag(tag))
    chip.append(label, remove)
    return chip
  })
  const add = document.createElement('button')
  add.type = 'button'
  add.className = 'pane-tag-add'
  add.innerHTML = `${ICONS.plus}<span></span>`
  add.querySelector('span').textContent = t('field.addTag')
  add.addEventListener('click', () => startTagInput(pane))
  pane.tagsEl.replaceChildren(...chips, add)
}

function startTagInput(pane) {
  const input = document.createElement('input')
  input.className = 'pane-tag-input'
  input.placeholder = t('field.tagInput')
  pane.tagsEl.querySelector('.pane-tag-add').replaceWith(input)
  input.focus()

  const listEl = document.createElement('div')
  listEl.className = 'tag-suggest'
  let items = []
  let list = null
  // Enter adds what was typed, unless the arrows picked a suggestion — a
  // new tag "foo" must not turn into an existing "food" by accident.
  let navigated = false
  let ended = false

  function typed() {
    return input.value.replace(/,/g, '').trim().replace(/^#/, '')
  }
  function ownsPopup() {
    return activePopup?.el === listEl
  }

  function add(tag) {
    const tags = parseTags(pane.tagsInput.value)
    if (tag && !tags.some((other) => other.toLowerCase() === tag.toLowerCase())) {
      const known = knownTags.find((other) => other.toLowerCase() === tag.toLowerCase())
      setPaneTags(pane, [...tags, known ?? tag])
    }
    restart()
  }
  function restart() {
    ended = true
    if (ownsPopup()) closePopup()
    renderPaneTags(pane)
    startTagInput(pane)
  }
  function end() {
    if (ended) return
    ended = true
    if (ownsPopup()) closePopup()
    const tag = typed()
    if (tag) {
      const tags = parseTags(pane.tagsInput.value)
      if (!tags.some((other) => other.toLowerCase() === tag.toLowerCase())) setPaneTags(pane, [...tags, tag])
    }
    renderPaneTags(pane)
  }

  function renderItem(item) {
    const row = document.createElement('button')
    row.className = 'menu-item tag-suggest-item'
    const label = document.createElement('span')
    label.className = 'folder-picker-label'
    if (item.create) {
      row.classList.add('create')
      row.innerHTML = ICONS.plus
      label.textContent = t('field.newTag', { name: item.tag })
      row.append(label)
    } else {
      row.innerHTML = ICONS.tag
      label.textContent = item.tag
      const count = document.createElement('span')
      count.className = 'count-badge'
      count.textContent = tagCount(item.tag)
      row.append(label, count)
    }
    return row
  }

  function draw() {
    navigated = false
    const query = typed().toLowerCase()
    const have = new Set(parseTags(pane.tagsInput.value).map((tag) => tag.toLowerCase()))
    items = knownTags
      .filter((tag) => !have.has(tag.toLowerCase()) && (!query || tag.toLowerCase().includes(query)))
      .sort((a, b) => tagCount(b) - tagCount(a))
      .slice(0, 8)
      .map((tag) => ({ tag }))
    if (query && !have.has(query) && !knownTags.some((tag) => tag.toLowerCase() === query)) {
      items.unshift({ tag: typed(), create: true })
    }
    if (!items.length) {
      if (ownsPopup()) closePopup()
      return
    }
    list = pickerList(listEl, items, -1, renderItem, (item) => add(item.tag))
    if (!ownsPopup()) showPopup(listEl, input)
  }

  input.addEventListener('input', draw)
  input.addEventListener('keydown', (event) => {
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && list && ownsPopup()) {
      event.preventDefault()
      list.setActive(list.active + (event.key === 'ArrowDown' ? 1 : -1))
      navigated = list.active >= 0
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (navigated && ownsPopup() && items[list.active]) add(items[list.active].tag)
      else if (typed()) add(typed())
      else end()
    } else if (event.key === ',') {
      event.preventDefault()
      if (typed()) add(typed())
    } else if (event.key === 'Backspace' && !input.value) {
      const tags = parseTags(pane.tagsInput.value)
      if (tags.length) {
        setPaneTags(pane, tags.slice(0, -1))
        restart()
      }
    } else if (event.key === 'Escape') {
      input.value = ''
      end()
    }
  })
  input.addEventListener('blur', () => setTimeout(() => input.isConnected && end(), 0))
  draw()
}

// --- Groups (tab bar) ---

function createGroup() {
  const container = document.createElement('div')
  container.className = 'panes-container'
  attachContainerDrop(container)
  panesContainer.appendChild(container)
  groups.push({ panes: [], container })
  setActiveGroup(groups.length - 1)
  return groups[groups.length - 1]
}

function setActiveGroup(index) {
  activeGroupIndex = index
  groups.forEach((group, i) => group.container.classList.toggle('hidden', i !== index))
  panes = groups[index].panes
  closePopup()
  selectedPanesForRemoval.clear()
  renumberPanes()
  updateCloseButtons()
  renderGroupTabs()
  refreshList()
}

async function closeGroup(index) {
  if (groups.length <= 1) return
  const group = groups[index]
  for (const pane of group.panes) {
    await pane.editor.destroy()
    pane.root.remove()
  }
  group.container.remove()
  groups.splice(index, 1)
  setActiveGroup(Math.min(index, groups.length - 1))
}

// Browser-tab behaviour: the tab is named after what is open in it, and
// falls back to its position while the group is still empty.
function groupLabel(group, index) {
  const names = group.panes.map((pane) => pane.nameInput.value.trim()).filter(Boolean)
  return names.length ? names.join(', ') : t('tabs.group', { n: index + 1 })
}

function renderGroupTabs() {
  groupTabsEl.innerHTML = ''
  groups.forEach((group, index) => {
    const tab = document.createElement('div')
    tab.className = index === activeGroupIndex ? 'group-tab active' : 'group-tab'

    const label = document.createElement('span')
    label.className = 'group-tab-label'
    label.textContent = groupLabel(group, index)
    tab.title = label.textContent
    tab.appendChild(label)

    if (groups.length > 1) {
      const closeBtn = document.createElement('button')
      closeBtn.type = 'button'
      closeBtn.className = 'icon-btn group-tab-close'
      closeBtn.innerHTML = ICONS.close
      closeBtn.title = t('tabs.close')
      closeBtn.addEventListener('click', (event) => {
        event.stopPropagation()
        closeGroup(index)
      })
      tab.appendChild(closeBtn)
    }

    tab.addEventListener('click', () => setActiveGroup(index))
    tab.addEventListener('auxclick', (event) => {
      if (event.button === 1) closeGroup(index)
    })
    groupTabsEl.appendChild(tab)
  })

  const addBtn = document.createElement('button')
  addBtn.type = 'button'
  addBtn.className = 'icon-btn group-tab-add'
  addBtn.innerHTML = ICONS.plus
  addBtn.title = t('tabs.newTitle')
  addBtn.addEventListener('click', () => openDocsInNewGroup([]))
  groupTabsEl.appendChild(addBtn)
}

/// Replaces what used to be `window.open('/?open=...')`: the documents land
/// in a fresh group in this window instead of a second browser window.
function openDocsInNewGroup(ids) {
  createGroup()
  const paneCount = Math.max(ids.length, 2)
  while (panes.length < paneCount) {
    createPane()
  }
  ids.forEach((id, index) => openDocInPane(panes[index], id))
}

// --- Panes ---

function refreshPaneTitle(pane) {
  const name = pane.nameInput.value.trim()
  pane.titleNumberEl.textContent = pane.number
  pane.titleNumberEl.title = t('pane.title', { n: pane.number })
  pane.titleTextEl.textContent = name || t('pane.untitled')
  pane.titleTextEl.classList.toggle('placeholder', !name)
  // Four panes across leave the header no room for the label, which then
  // ellipsises away entirely; the tooltip is how it stays recoverable.
  pane.titleTextEl.title = `${t('pane.title', { n: pane.number })} — ${pane.titleTextEl.textContent}\n${t('field.rename')}`
  pane.dirtyEl.classList.toggle('hidden', !pane.dirty)
  pane.deleteBtn.disabled = !pane.docId
  refreshPaneExport(pane)
}

// Exporting an empty editor would only raise a save dialog for nothing.
function refreshPaneExport(pane) {
  if (!pane.editor) return
  pane.exportBtn.disabled = getPaneText(pane).trim() === ''
}

function renumberPanes() {
  panes.forEach((pane, index) => {
    pane.number = index + 1
    refreshPaneTitle(pane)
  })
  layoutSplitters(groups[activeGroupIndex])
}

function setPaneStatus(pane, message = '', kind = '') {
  pane.statusEl.textContent = message
  pane.statusEl.className = `pane-status status ${kind}`
}

function setPaneDirty(pane, dirty) {
  pane.dirty = dirty
  if (dirty) setPaneStatus(pane, t('status.unsaved'), 'warn')
  refreshPaneTitle(pane)
}

// --- Splitters between panes ---
// Panes are sized by flex-grow weight from a zero basis. A drag first pins
// every pane's weight to its current pixel width (so nothing else moves), then
// trades width between exactly the two neighbours of the splitter — the sum of
// the two stays the same, which is what makes the middle panes behave like the
// first one.

const PANE_MIN_WIDTH = 300

function layoutSplitters(group) {
  if (!group) return
  group.container.querySelectorAll(':scope > .pane-splitter').forEach((el) => el.remove())
  group.panes.forEach((pane, index) => {
    if (index === 0) return
    const splitter = document.createElement('div')
    splitter.className = 'pane-splitter'
    splitter.title = t('pane.splitterTitle')
    group.container.insertBefore(splitter, pane.root)
    attachSplitter(splitter, group, group.panes[index - 1], pane)
  })
}

function pinPaneWeights(group) {
  // Every width is measured before any is written: writing one re-lays out the
  // row, and reading the next pane after that would measure the shifted size.
  const widths = group.panes.map((pane) => pane.root.getBoundingClientRect().width)
  group.panes.forEach((pane, index) => {
    pane.root.style.flexGrow = String(widths[index])
  })
}

function attachSplitter(splitter, group, left, right) {
  splitter.addEventListener('mousedown', (e) => {
    e.preventDefault()
    pinPaneWeights(group)
    const startX = e.clientX
    const leftWidth = left.root.getBoundingClientRect().width
    const rightWidth = right.root.getBoundingClientRect().width
    const total = leftWidth + rightWidth
    document.body.classList.add('resizing')
    splitter.classList.add('dragging')

    function onMove(ev) {
      const newLeft = Math.min(total - PANE_MIN_WIDTH, Math.max(PANE_MIN_WIDTH, leftWidth + ev.clientX - startX))
      left.root.style.flexGrow = String(newLeft)
      right.root.style.flexGrow = String(total - newLeft)
    }
    function onUp() {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
      document.body.classList.remove('resizing')
      splitter.classList.remove('dragging')
    }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  })
  splitter.addEventListener('dblclick', () => {
    for (const pane of group.panes) pane.root.style.flexGrow = ''
  })
}

// --- Drag and drop: sidebar documents onto panes ---

function isDocDrag(event) {
  return event.dataTransfer?.types.includes(DOC_MIME)
}

function clearDropTargets() {
  document.querySelectorAll('.drop-target').forEach((el) => el.classList.remove('drop-target'))
}

// Capture phase on the pane: the editor inside handles text drops itself, and
// would otherwise paste the document id into the JSON.
function attachPaneDrop(pane) {
  const { root } = pane
  root.addEventListener(
    'dragover',
    (event) => {
      if (!isDocDrag(event)) return
      event.preventDefault()
      event.stopPropagation()
      event.dataTransfer.dropEffect = 'copy'
      root.classList.add('drop-target')
    },
    true,
  )
  root.addEventListener(
    'dragleave',
    (event) => {
      if (!root.contains(event.relatedTarget)) root.classList.remove('drop-target')
    },
    true,
  )
  root.addEventListener(
    'drop',
    (event) => {
      if (!isDocDrag(event)) return
      event.preventDefault()
      event.stopPropagation()
      clearDropTargets()
      openDocInPane(pane, event.dataTransfer.getData(DOC_MIME))
    },
    true,
  )
}

// Dropping on the empty strip next to the panes opens a new editor.
function attachContainerDrop(container) {
  container.addEventListener('dragover', (event) => {
    if (!isDocDrag(event) || event.target !== container) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'copy'
  })
  container.addEventListener('drop', async (event) => {
    if (!isDocDrag(event) || event.target !== container) return
    event.preventDefault()
    clearDropTargets()
    const pane = createPane()
    await openDocInPane(pane, event.dataTransfer.getData(DOC_MIME))
  })
}

document.addEventListener('dragend', clearDropTargets)

// Editor font size. This is the *content* size only — the editor's own toolbar
// and the app around it keep their size, the way an editor's font setting
// behaves rather than a browser zoom. (Window-wide zoom lives in the View menu.)
const FONT_SIZE_MIN = 10
const FONT_SIZE_MAX = 24
const FONT_SIZE_DEFAULT = 14

// The last size chosen anywhere becomes the starting size for panes opened
// afterwards, so the preference sticks without being a global setting.
let lastFontSize = clampFontSize(Number(localStorage.getItem('editorFontSize')) || FONT_SIZE_DEFAULT)

function clampFontSize(size) {
  return Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, Math.round(size)))
}

/**
 * vanilla-jsoneditor sizes its content from two CSS variables — `-mono` for
 * text mode and the code font, the other for tree mode — whose defaults are
 * 14px and 16px. Setting them on the pane's own container keeps the change
 * scoped to that editor; the ratio between them is preserved so tree mode
 * stays proportional to text mode.
 */
function applyEditorFontSize(el, size) {
  el.style.setProperty('--jse-font-size-mono', `${size}px`)
  el.style.setProperty('--jse-font-size', `${Math.round((size * 8) / 7)}px`)
}

function attachZoom(pane, root) {
  const editorEl = root.querySelector('.pane-editor')
  const outBtn = root.querySelector('.zoom-out')
  const inBtn = root.querySelector('.zoom-in')
  const valueBtn = root.querySelector('.zoom-value')

  pane.setFontSize = (size) => {
    pane.fontSize = clampFontSize(size)
    applyEditorFontSize(editorEl, pane.fontSize)
    valueBtn.textContent = pane.fontSize
    outBtn.disabled = pane.fontSize <= FONT_SIZE_MIN
    inBtn.disabled = pane.fontSize >= FONT_SIZE_MAX
    lastFontSize = pane.fontSize
    localStorage.setItem('editorFontSize', String(pane.fontSize))
  }

  outBtn.addEventListener('click', () => pane.setFontSize(pane.fontSize - 1))
  inBtn.addEventListener('click', () => pane.setFontSize(pane.fontSize + 1))
  valueBtn.addEventListener('click', () => pane.setFontSize(FONT_SIZE_DEFAULT))

  // Ctrl/Cmd + wheel over the editor, the gesture every editor has. Passive
  // has to be off or the scroll cannot be cancelled.
  editorEl.addEventListener(
    'wheel',
    (event) => {
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      pane.setFontSize(pane.fontSize + (event.deltaY < 0 ? 1 : -1))
    },
    { passive: false },
  )

  pane.setFontSize(lastFontSize)
}

function createPane() {
  const group = groups[activeGroupIndex]
  const root = document.createElement('div')
  root.className = 'pane'
  root.innerHTML = `
    <div class="pane-drop-hint"></div>
    <div class="pane-header">
      <span class="pane-title">
        <span class="pane-number"></span>
        <span class="pane-title-text"></span>
        <input class="pane-name-input hidden" data-i18n-placeholder="field.namePlaceholder" placeholder="${t('field.namePlaceholder')}" />
        <span class="pane-dirty hidden"></span>
      </span>
      <span class="pane-zoom">
        <button type="button" class="zoom-btn zoom-out" data-i18n-title="zoom.out" title="${t('zoom.out')}">−</button>
        <button type="button" class="zoom-value" data-i18n-title="zoom.reset" title="${t('zoom.reset')}"></button>
        <button type="button" class="zoom-btn zoom-in" data-i18n-title="zoom.in" title="${t('zoom.in')}">+</button>
      </span>
      <span class="pane-header-actions">
        <button type="button" class="icon-btn pane-new" data-i18n-title="pane.newTitle" title="${t('pane.newTitle')}">${ICONS.newFile}</button>
        <button type="button" class="icon-btn pane-export" data-i18n-title="pane.exportTitle" title="${t('pane.exportTitle')}">${ICONS.download}</button>
        <button type="button" class="icon-btn danger pane-delete-btn" data-i18n-title="pane.deleteTitle" title="${t('pane.deleteTitle')}">${ICONS.trash}</button>
        <button type="button" class="btn pane-save" data-i18n-title="pane.saveTitle" title="${t('pane.saveTitle')}">${ICONS.save}<span data-i18n="common.save">${t('common.save')}</span></button>
        <span class="pane-header-sep"></span>
        <button type="button" class="icon-btn pane-close-btn" data-i18n-title="pane.closeTitle" title="${t('pane.closeTitle')}">${ICONS.close}</button>
      </span>
    </div>
    <div class="pane-meta">
      <button type="button" class="pane-folder-chip"></button>
      <span class="pane-meta-sep"></span>
      <span class="pane-tags"></span>
      <span class="pane-status status"></span>
    </div>
    <div class="pane-editor"></div>
  `
  root.querySelector('.pane-drop-hint').textContent = t('pane.dropHint')

  // A pane added after the others were resized joins at their average
  // width, instead of at weight 1 next to weights in the hundreds.
  const weights = group.panes.map((p) => Number(p.root.style.flexGrow)).filter(Boolean)
  if (weights.length) root.style.flexGrow = String(weights.reduce((a, b) => a + b, 0) / weights.length)
  group.container.appendChild(root)

  const statusEl = root.querySelector('.pane-status')

  const pane = {
    number: 0,
    docId: null,
    dirty: false,
    root,
    nameInput: root.querySelector('.pane-name-input'),
    // Folder and tags have no text box of their own any more; these detached
    // inputs just hold the values, as comma-joined text for the tags.
    folderInput: document.createElement('input'),
    tagsInput: document.createElement('input'),
    folderChip: root.querySelector('.pane-folder-chip'),
    tagsEl: root.querySelector('.pane-tags'),
    statusEl,
    titleNumberEl: root.querySelector('.pane-number'),
    titleTextEl: root.querySelector('.pane-title-text'),
    dirtyEl: root.querySelector('.pane-dirty'),
    deleteBtn: root.querySelector('.pane-delete-btn'),
    exportBtn: root.querySelector('.pane-export'),
    closeBtn: root.querySelector('.pane-close-btn'),
    refreshFieldDisplays: () => {
      refreshFolderChip(pane)
      renderPaneTags(pane)
      refreshPaneTitle(pane)
    },
  }

  let suppressDirty = true
  pane.editor = createJSONEditor({
    target: root.querySelector('.pane-editor'),
    props: {
      content: { text: '' },
      mode: 'text',
      onChange: () => {
        refreshPaneExport(pane)
        if (suppressDirty) return
        setPaneDirty(pane, true)
      },
    },
  })
  suppressDirty = false
  pane.setEditorText = (text) => {
    suppressDirty = true
    pane.editor.update({ text: text ?? '' })
    suppressDirty = false
    refreshPaneExport(pane)
  }

  attachNameEditor(pane)
  pane.folderChip.addEventListener('click', (event) => {
    const folder = pane.folderInput.value.trim()
    if ((event.ctrlKey || event.metaKey) && folder) revealFolder(folder)
    else showFolderPicker(pane)
  })
  pane.refreshFieldDisplays()

  root.addEventListener('focusin', () => {
    lastFocusedPane = pane
  })
  pane.closeBtn.addEventListener('click', () => closePane(pane))
  root.querySelector('.pane-new').addEventListener('click', () => resetPane(pane))
  root.querySelector('.pane-save').addEventListener('click', () => savePane(pane))
  pane.deleteBtn.addEventListener('click', () => deletePane(pane))
  // Deliberately exports what is on screen rather than the stored copy — the
  // same choice the compare dialog makes. The sidebar's row icon is the one
  // that writes what is saved.
  root.querySelector('.pane-export').addEventListener('click', async () => {
    if (getPaneText(pane).trim() === '') return
    try {
      const result = await exportTextToFile(pane.nameInput.value.trim(), getPaneText(pane))
      if (!result.cancelled) showToast(t('status.exported'), 'download')
    } catch (err) {
      setPaneStatus(pane, t('export.failed', { error: err.message }), 'error')
    }
  })
  attachZoom(pane, root)
  attachPaneDrop(pane)

  panes.push(pane)
  renumberPanes()
  updateCloseButtons()
  renderGroupTabs()
  return pane
}

function updateCloseButtons() {
  const disable = panes.length <= 1
  for (const pane of panes) {
    pane.closeBtn.disabled = disable
  }
  const disableRemove = panes.length <= 2
  removePaneBtn.disabled = disableRemove
  removePaneMenuBtn.disabled = disableRemove
  compareBtn.disabled = panes.length < 2
}

// The comparison dialog only ever sees a snapshot of what is on screen, so it
// diffs unsaved edits too — which is the point of comparing editors rather
// than stored documents.
compareBtn.addEventListener('click', () => {
  openCompare(
    panes.map((pane) => ({
      label: t('pane.title', { n: pane.number }),
      name: pane.nameInput.value.trim(),
      text: getPaneText(pane),
    })),
  )
})

async function closePane(pane) {
  if (panes.length <= 1) return
  await pane.editor.destroy()
  pane.root.remove()
  panes.splice(panes.indexOf(pane), 1)
  selectedPanesForRemoval.delete(pane)
  if (lastFocusedPane === pane) lastFocusedPane = null
  renumberPanes()
  updateCloseButtons()
  renderGroupTabs()
  refreshList()
}

function showRemovePaneMenu() {
  const menu = document.createElement('div')
  menu.className = 'remove-pane-menu'

  for (const pane of panes) {
    const label = document.createElement('label')
    label.className = 'remove-pane-item'
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = selectedPanesForRemoval.has(pane)
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) selectedPanesForRemoval.add(pane)
      else selectedPanesForRemoval.delete(pane)
    })
    const text = document.createElement('span')
    const name = pane.nameInput.value.trim()
    text.textContent = `${t('pane.title', { n: pane.number })}${name ? ` — ${name}` : ''}`
    label.append(checkbox, text)
    menu.appendChild(label)
  }

  const sep = document.createElement('div')
  sep.className = 'menu-sep'
  menu.appendChild(sep)
  menu.appendChild(
    menuItem({
      icon: 'close',
      label: t('common.clear'),
      onClick: () => {
        selectedPanesForRemoval.clear()
        showRemovePaneMenu()
      },
    }),
  )

  showPopup(menu, removePaneMenuBtn)
}

async function removeSelectedOrTrailingPanes() {
  if (selectedPanesForRemoval.size > 0) {
    const toRemove = panes.filter((pane) => selectedPanesForRemoval.has(pane))
    for (const pane of toRemove) {
      await closePane(pane)
    }
  } else {
    while (panes.length > 2) {
      await closePane(panes[panes.length - 1])
    }
  }
  closePopup()
}

removePaneMenuBtn.addEventListener('click', () => {
  if (activePopup?.anchor === removePaneMenuBtn) closePopup()
  else showRemovePaneMenu()
})

removePaneBtn.addEventListener('click', removeSelectedOrTrailingPanes)

/**
 * Hands one document's text to the main process, which raises the native save
 * dialog and writes it. The window cannot touch the filesystem itself.
 *
 * @returns `{path}`, or `{cancelled: true}` when the dialog was dismissed.
 */
async function exportTextToFile(name, content) {
  const res = await fetch('/api/documents/export-file', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, content }),
  })
  const body = await res.json()
  if (!res.ok) throw new Error(body.error || res.status)
  return body
}

function getPaneText(pane) {
  const content = pane.editor.get()
  return content.json !== undefined ? JSON.stringify(content.json, null, 2) : content.text
}

async function openDocInPane(pane, id) {
  const res = await fetch(`/api/documents/${id}`)
  if (!res.ok) return
  const doc = await res.json()
  pane.docId = doc.id
  pane.nameInput.value = doc.name
  pane.folderInput.value = doc.folder
  pane.tagsInput.value = doc.tags.join(', ')
  pane.setEditorText(doc.content)
  pane.dirty = false
  setPaneStatus(pane)
  pane.refreshFieldDisplays()
  renderGroupTabs()
  rememberRecent(doc.id)
  refreshList()
}

async function savePane(pane) {
  const name = pane.nameInput.value.trim()
  if (!name) {
    setPaneStatus(pane, t('status.nameRequired'), 'error')
    pane.editName()
    return
  }
  const folder = pane.folderInput.value.trim()
  const tags = pane.tagsInput.value
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
  const content = getPaneText(pane)

  const method = pane.docId ? 'PUT' : 'POST'
  const url = pane.docId ? `/api/documents/${pane.docId}` : '/api/documents'

  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, folder, tags, content }),
  })

  if (!res.ok) {
    setPaneStatus(pane, t('status.saveError'), 'error')
    return
  }

  const saved = await res.json()
  pane.docId = saved.id
  pane.dirty = false
  setPaneStatus(pane, t('status.saved'), 'ok')
  refreshPaneTitle(pane)
  showToast(t('toast.saved', { name }), 'check')
  renderGroupTabs()
  await refreshFilters()
  await refreshList()
}

function clearPaneDoc(pane, statusMessage = '') {
  pane.docId = null
  pane.dirty = false
  pane.nameInput.value = ''
  pane.folderInput.value = ''
  pane.tagsInput.value = ''
  pane.setEditorText('')
  setPaneStatus(pane, statusMessage)
  pane.refreshFieldDisplays()
  renderGroupTabs()
}

function resetPane(pane) {
  clearPaneDoc(pane)
  refreshList()
}

async function deletePane(pane) {
  if (!pane.docId) return
  if (!confirm(t('doc.confirmDeleteGeneric'))) return
  await fetch(`/api/documents/${pane.docId}`, { method: 'DELETE' })
  clearPaneDoc(pane)
  await refreshFilters()
  await refreshList()
}

/**
 * Rewrites one stored document's folder or tags (what a drop onto the folder
 * tree or a tag chip does), and keeps any editor showing it in step.
 */
async function updateDocMeta(id, mutate) {
  const res = await fetch(`/api/documents/${id}`)
  if (!res.ok) return null
  const doc = await res.json()
  const next = mutate({ name: doc.name, folder: doc.folder, tags: [...doc.tags], content: doc.content })
  const put = await fetch(`/api/documents/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(next),
  })
  if (!put.ok) return null
  for (const group of groups) {
    for (const pane of group.panes) {
      if (pane.docId !== id) continue
      pane.folderInput.value = next.folder
      pane.tagsInput.value = next.tags.join(', ')
      pane.refreshFieldDisplays()
    }
  }
  await refreshFilters()
  await refreshList()
  return next
}

/** Documents in a folder or anywhere below it. */
function folderCount(path) {
  return allDocs.filter((doc) => doc.folder === path || doc.folder.startsWith(`${path}/`)).length
}

// --- Sidebar: tags ---
// Each tag opens like a folder and lists the documents carrying it.

// A document dragged from the list can be dropped on a folder (moves it
// there) or on a tag (adds the tag).
function attachMetaDrop(el, onDrop) {
  el.addEventListener('dragover', (event) => {
    if (!isDocDrag(event)) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    el.classList.add('drop-target')
  })
  el.addEventListener('dragleave', (event) => {
    if (!el.contains(event.relatedTarget)) el.classList.remove('drop-target')
  })
  el.addEventListener('drop', (event) => {
    if (!isDocDrag(event)) return
    event.preventDefault()
    clearDropTargets()
    onDrop(event.dataTransfer.getData(DOC_MIME))
  })
}

function tagDocCounts() {
  const counts = new Map()
  for (const doc of allDocs) for (const tag of doc.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  return counts
}

// Tags sit as a strip of chips above the folder tree: two rows at most until
// "+N more" is clicked, so the tree never gets pushed far down.
function renderTags() {
  tagListEl.innerHTML = ''
  tagCountEl.textContent = knownTags.length || ''
  // A filter left over from a tag that no longer exists would hide everything.
  for (const tag of [...state.tags]) if (!knownTags.includes(tag)) state.tags.delete(tag)
  if (!knownTags.length) {
    tagListEl.innerHTML = `<div class="side-empty">${escapeHtml(t('sidebar.noTags'))}</div>`
    renderActiveFilters()
    return
  }
  const counts = tagDocCounts()
  const sorted = [...knownTags].sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a.localeCompare(b))
  const chips = sorted.map((tag) => {
    const chip = document.createElement('button')
    chip.type = 'button'
    chip.className = 'tag-chip' + (state.tags.has(tag) ? ' active' : '')
    chip.title = t('sidebar.dropToTag')
    chip.innerHTML = `<span class="tag-chip-name"></span><span class="tag-chip-count">${counts.get(tag) ?? 0}</span>`
    chip.firstElementChild.textContent = tag
    chip.addEventListener('click', () => toggleTagFilter(tag))
    attachMetaDrop(chip, async (docId) => {
      const next = await updateDocMeta(docId, (doc) => ({
        ...doc,
        tags: doc.tags.includes(tag) ? doc.tags : [...doc.tags, tag],
      }))
      if (next) showToast(t('toast.tagged', { name: next.name, tag }), 'tag')
    })
    tagListEl.appendChild(chip)
    return chip
  })

  // Cut to the chips that fit in TAG_CHIP_ROWS rows (the open tag always
  // stays), and say how many are left.
  if (!tagsShowAll && !tagStripEl.classList.contains('collapsed')) {
    const tops = [...new Set(chips.map((c) => c.offsetTop))].sort((a, b) => a - b)
    if (tops.length > TAG_CHIP_ROWS) {
      const more = document.createElement('button')
      more.type = 'button'
      more.className = 'tag-chip tag-more'
      tagListEl.appendChild(more)
      const limit = tops[TAG_CHIP_ROWS]
      let hidden = 0
      // Drop chips from the end until the "+N" button itself fits in the rows.
      for (let i = chips.length - 1; i >= 0; i--) {
        more.textContent = t('tags.more', { count: hidden })
        if (more.offsetTop < limit) break
        if (chips[i].classList.contains('active')) continue
        chips[i].remove()
        hidden++
      }
      more.textContent = t('tags.more', { count: hidden })
      more.addEventListener('click', () => {
        tagsShowAll = true
        renderTags()
      })
    }
  } else if (tagsShowAll) {
    const less = document.createElement('button')
    less.type = 'button'
    less.className = 'tag-chip tag-more'
    less.textContent = t('tags.less')
    less.addEventListener('click', () => {
      tagsShowAll = false
      renderTags()
    })
    tagListEl.appendChild(less)
  }
  renderActiveFilters()
}

function toggleTagFilter(tag) {
  if (state.tags.has(tag)) state.tags.delete(tag)
  else state.tags.add(tag)
  renderTags()
  refreshList()
}

function clearTagFilters() {
  state.tags.clear()
  renderTags()
  refreshList()
}

// One pill per ticked tag between the strip and the tree, so what the tree
// is filtered by stays in sight even with the strip folded away.
function renderActiveFilters() {
  activeFiltersEl.innerHTML = ''
  activeFiltersEl.classList.toggle('hidden', state.tags.size === 0)
  if (!state.tags.size) return
  activeFiltersEl.insertAdjacentHTML('beforeend', `<span class="active-filters-icon">${ICONS.tag}</span>`)
  for (const tag of state.tags) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'filter-pill'
    btn.title = t('filters.remove')
    btn.innerHTML = `<span class="filter-pill-label"></span><span class="filter-pill-remove">${ICONS.close}</span>`
    btn.querySelector('.filter-pill-label').textContent = tag
    btn.addEventListener('click', () => toggleTagFilter(tag))
    activeFiltersEl.appendChild(btn)
  }
  const clear = document.createElement('button')
  clear.type = 'button'
  clear.className = 'clear-all-link'
  clear.textContent = t('common.clear')
  clear.addEventListener('click', clearTagFilters)
  activeFiltersEl.appendChild(clear)
}

function setTagStripOpen(open) {
  tagStripEl.classList.toggle('collapsed', !open)
  localStorage.setItem('tagsOpen', open ? '1' : '0')
  renderTags()
}

$('tag-strip-toggle').addEventListener('click', () => setTagStripOpen(tagStripEl.classList.contains('collapsed')))
tagStripEl.classList.toggle('collapsed', localStorage.getItem('tagsOpen') === '0')

// Chips are measured to cut them at two rows, so redraw when the sidebar's
// width or visibility changes them.
let tagStripWidth = 0
new ResizeObserver(([entry]) => {
  const width = Math.round(entry.contentRect.width)
  if (width === tagStripWidth) return
  tagStripWidth = width
  // Next frame: redrawing inside the callback resizes what is observed.
  if (!tagsShowAll) requestAnimationFrame(renderTags)
}).observe(tagStripEl)

/** Adds a tag to the tree filter (what clicking a tag on an editor does). */
function revealTag(tag) {
  setSideTab('files')
  setSidebarCollapsed(false)
  if (!state.tags.has(tag)) toggleTagFilter(tag)
}

async function refreshFilters() {
  const [folders, tags, docs] = await Promise.all([
    fetch('/api/documents/folders').then((r) => r.json()),
    fetch('/api/documents/tags').then((r) => r.json()),
    fetch('/api/documents').then((r) => r.json()),
  ])

  knownFolders = folders
  knownTags = tags
  allDocs = docs

  renderTags()
  renderRecent()
}

/** Opens the Folders tab with a folder and its parents expanded, and points at it. */
async function revealFolder(path) {
  setSideTab('files')
  setSidebarCollapsed(false)
  const parts = path.split('/')
  for (let i = 1; i <= parts.length; i++) collapsedFolders.delete(parts.slice(0, i).join('/'))
  localStorage.setItem('collapsedFolders', JSON.stringify([...collapsedFolders]))
  await refreshList()
  const row = [...docListEl.querySelectorAll('.tree-folder')].find((li) => li.dataset.path === path)?.firstElementChild
  if (!row) return
  row.scrollIntoView({ block: 'nearest' })
  row.classList.add('flash')
  setTimeout(() => row.classList.remove('flash'), 1200)
}

// --- Sidebar: recent ---

function rememberRecent(id) {
  recentDocs = [{ id, at: new Date().toISOString() }, ...recentDocs.filter((r) => r.id !== id)].slice(0, RECENT_LIMIT)
  localStorage.setItem('recentDocs', JSON.stringify(recentDocs))
}

function isDocOpen(id) {
  return groups.some((group) => group.panes.some((pane) => pane.docId === id))
}

function renderRecent() {
  const byId = new Map(allDocs.map((doc) => [doc.id, doc]))
  // Deleted documents drop out of the history for good.
  const known = recentDocs.filter((r) => byId.has(r.id))
  if (allDocs.length && known.length !== recentDocs.length) {
    recentDocs = known
    localStorage.setItem('recentDocs', JSON.stringify(recentDocs))
  }
  recentCountEl.textContent = known.length || ''
  const q = recentSearch.toLowerCase()
  const items = known.filter(({ id }) => {
    const doc = byId.get(id)
    return !q || doc.name.toLowerCase().includes(q) || doc.folder.toLowerCase().includes(q)
  })

  recentListEl.innerHTML = ''
  if (!items.length) {
    const li = document.createElement('li')
    li.className = 'doc-list-empty'
    li.innerHTML = `${ICONS.restore}<div class="doc-list-empty-title"></div>`
    li.querySelector('.doc-list-empty-title').textContent = q ? t('recent.noMatch') : t('recent.empty')
    recentListEl.appendChild(li)
    return
  }
  for (const { id, at } of items) {
    const doc = byId.get(id)
    recentListEl.appendChild(buildDocRow(doc, { recentAt: at }))
  }
}

recentSearchInput.addEventListener('input', () => {
  recentSearch = recentSearchInput.value.trim()
  renderRecent()
})

clearRecentBtn.addEventListener('click', () => {
  recentDocs = []
  localStorage.setItem('recentDocs', '[]')
  renderRecent()
})

// --- Sidebar: list ---

function paneLabel(index) {
  if (panes.length === 2) return index === 0 ? t('pane.openLeft') : t('pane.openRight')
  return t('pane.openIn', { n: panes[index].number })
}

function showOpenMenu(li, docId, event) {
  const menu = document.createElement('div')
  menu.className = 'open-menu'
  panes.forEach((pane, index) => {
    const name = pane.nameInput.value.trim()
    menu.appendChild(
      menuItem({
        icon: 'file',
        label: paneLabel(index),
        hint: name || t('pane.untitled'),
        onClick: () => openDocInPane(pane, docId),
      }),
    )
  })
  const sep = document.createElement('div')
  sep.className = 'menu-sep'
  menu.appendChild(sep)
  menu.appendChild(
    menuItem({
      icon: 'columnsPlus',
      label: t('pane.openNew'),
      onClick: async () => {
        const pane = createPane()
        await openDocInPane(pane, docId)
      },
    }),
  )
  const rect = li.getBoundingClientRect()
  const x = event?.clientX ?? rect.left + 24
  showPopup(menu, li, { at: { left: x, right: x, top: rect.top, bottom: rect.bottom } })
}

function showSortMenu() {
  const menu = document.createElement('div')
  for (const key of ['created', 'updated', 'name']) {
    menu.appendChild(
      menuItem({
        icon: sortOrder === key ? 'check' : null,
        label: t(`sort.${key}`),
        checked: sortOrder === key,
        onClick: () => {
          sortOrder = key
          localStorage.setItem('sortOrder', key)
          refreshList()
        },
      }),
    )
  }
  showPopup(menu, sortBtn, { align: 'end' })
}

sortBtn.addEventListener('click', () => {
  if (activePopup?.anchor === sortBtn) closePopup()
  else showSortMenu()
})

function sortDocs(docs) {
  const sorted = [...docs]
  if (sortOrder === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name, lang))
  else if (sortOrder === 'updated') sorted.sort((a, b) => (b.updated_at ?? '').localeCompare(a.updated_at ?? ''))
  return sorted
}

// The documents the list currently shows (after search and filters) — what
// "Select all" selects.
let listedDocs = []

function allListedSelected() {
  return listedDocs.length > 0 && listedDocs.every((doc) => selectedDocIds.has(doc.id))
}

function updateSelectionBar() {
  const count = selectedDocIds.size
  // In select mode the bar stays up even with nothing picked, so "Select all"
  // is reachable before the first click.
  selectionBarEl.classList.toggle('hidden', count === 0 && !selectMode)
  selectionCountEl.textContent = t('selection.count', { count })
  selectAllBtn.textContent = allListedSelected() ? t('selection.deselectAll') : t('selection.selectAll')
  selectAllBtn.disabled = listedDocs.length === 0
  deleteSelectedBtn.textContent = t('selection.delete', { count })
  deleteSelectedBtn.disabled = count === 0
  openNewWindowBtn.disabled = count === 0

  selectionOpenListEl.innerHTML = ''
  for (const id of selectedDocIds) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'selection-open-item'
    btn.innerHTML = `${ICONS.file}<span></span>`
    btn.querySelector('span').textContent = selectedDocNames.get(id) || ''
    btn.addEventListener('click', () => {
      openDocsInNewGroup([id])
    })
    selectionOpenListEl.appendChild(btn)
  }
}

function toggleSelected(id, li, name) {
  if (selectedDocIds.has(id)) {
    selectedDocIds.delete(id)
    selectedDocNames.delete(id)
  } else {
    selectedDocIds.add(id)
    selectedDocNames.set(id, name)
  }
  const checkbox = li.querySelector('.doc-select-checkbox')
  if (checkbox) checkbox.checked = selectedDocIds.has(id)
  li.classList.toggle('selected', selectedDocIds.has(id))
  updateSelectionBar()
}

function clearSelection() {
  selectedDocIds.clear()
  selectedDocNames.clear()
  sidebarBodyEl.querySelectorAll('.doc-item.selected').forEach((el) => el.classList.remove('selected'))
  sidebarBodyEl.querySelectorAll('.doc-select-checkbox').forEach((el) => {
    el.checked = false
  })
  updateSelectionBar()
}

selectAllBtn.addEventListener('click', () => {
  if (allListedSelected()) {
    clearSelection()
    return
  }
  for (const doc of listedDocs) {
    selectedDocIds.add(doc.id)
    selectedDocNames.set(doc.id, doc.name)
  }
  docListEl.querySelectorAll('.doc-item').forEach((li) => {
    if (!selectedDocIds.has(li.dataset.id)) return
    li.classList.add('selected')
    const checkbox = li.querySelector('.doc-select-checkbox')
    if (checkbox) checkbox.checked = true
  })
  updateSelectionBar()
})

deleteSelectedBtn.addEventListener('click', async () => {
  const ids = [...selectedDocIds]
  if (!ids.length) return
  if (!confirm(t('selection.confirmDelete', { count: ids.length }))) return
  await Promise.all(ids.map((id) => fetch(`/api/documents/${id}`, { method: 'DELETE' })))
  const gone = new Set(ids)
  for (const group of groups) {
    for (const pane of group.panes) {
      if (gone.has(pane.docId)) clearPaneDoc(pane, t('status.deleted'))
    }
  }
  clearSelection()
  await refreshFilters()
  await refreshList()
  showToast(t('selection.deleted', { count: ids.length }), 'trash')
})

openNewWindowBtn.addEventListener('click', () => {
  openDocsInNewGroup([...selectedDocIds])
  clearSelection()
})

selectModeBtn.addEventListener('click', () => {
  selectMode = !selectMode
  selectModeBtn.classList.toggle('active', selectMode)
  if (!selectMode) {
    clearSelection()
  }
  updateSelectionBar()
  refreshList()
  renderRecent()
})

detailsToggleBtn.addEventListener('click', () => {
  showDetails = !showDetails
  localStorage.setItem('showDetails', showDetails ? '1' : '0')
  detailsToggleBtn.classList.toggle('active', showDetails)
  refreshList()
  renderRecent()
})
detailsToggleBtn.classList.toggle('active', showDetails)

collapseAllBtn.addEventListener('click', () => {
  for (const li of docListEl.querySelectorAll('.tree-folder')) collapsedFolders.add(li.dataset.path)
  localStorage.setItem('collapsedFolders', JSON.stringify([...collapsedFolders]))
  refreshList()
})

clearSelectionBtn.addEventListener('click', () => {
  // Cancel leaves select mode too; otherwise the bar would just stay up empty.
  if (selectMode) selectModeBtn.click()
  else clearSelection()
})

function renderEmptyList() {
  const filtered = Boolean(state.search) || state.tags.size > 0
  const li = document.createElement('li')
  li.className = 'doc-list-empty'
  li.innerHTML = `${filtered ? ICONS.search : ICONS.file}<div class="doc-list-empty-title"></div>`
  li.querySelector('.doc-list-empty-title').textContent = filtered ? t('files.noMatch') : t('files.empty')
  if (filtered) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'btn btn-sm'
    btn.textContent = t('filters.clearAll')
    btn.addEventListener('click', () => {
      searchInput.value = ''
      state.search = ''
      clearTagFilters()
    })
    li.appendChild(btn)
  } else {
    const hint = document.createElement('div')
    hint.textContent = t('files.emptyHint')
    li.appendChild(hint)
  }
  docListEl.appendChild(li)
}

function buildDocTree(docs) {
  const root = { path: '', folders: new Map(), docs: [] }
  for (const doc of docs) {
    let node = root
    for (const part of doc.folder.split('/').filter(Boolean)) {
      const path = node.path ? `${node.path}/${part}` : part
      if (!node.folders.has(part)) node.folders.set(part, { path, folders: new Map(), docs: [] })
      node = node.folders.get(part)
    }
    node.docs.push(doc)
  }
  return root
}

function treeDocCount(node) {
  let n = node.docs.length
  for (const child of node.folders.values()) n += treeDocCount(child)
  return n
}

// While a search or tag filter is on, every folder is shown open: a match
// hidden inside a collapsed folder would look like no match at all.
function renderTreeNode(node, ul, forceOpen) {
  const names = [...node.folders.keys()].sort((a, b) => a.localeCompare(b, lang))
  for (const name of names) {
    const child = node.folders.get(name)
    const li = document.createElement('li')
    li.className = 'tree-folder' + (!forceOpen && collapsedFolders.has(child.path) ? ' collapsed' : '')
    li.dataset.path = child.path
    const row = document.createElement('div')
    row.className = 'folder-row'
    row.title = `${child.path}\n${t('sidebar.dropToFolder')}`
    row.innerHTML = `
      <span class="folder-caret">${ICONS.chevron}</span>
      <span class="folder-icon">${ICONS.folder}</span>
      <span class="folder-name"></span>
      <span class="count-badge">${treeDocCount(child)}</span>`
    row.querySelector('.folder-name').textContent = name
    row.addEventListener('click', () => {
      const collapsed = li.classList.toggle('collapsed')
      if (collapsed) collapsedFolders.add(child.path)
      else collapsedFolders.delete(child.path)
      localStorage.setItem('collapsedFolders', JSON.stringify([...collapsedFolders]))
    })
    attachMetaDrop(row, async (docId) => {
      const next = await updateDocMeta(docId, (doc) => ({ ...doc, folder: child.path }))
      if (next) showToast(t('toast.moved', { name: next.name, folder: child.path }), 'folder')
    })
    const sub = document.createElement('ul')
    sub.className = 'tree-children'
    renderTreeNode(child, sub, forceOpen)
    li.append(row, sub)
    ul.appendChild(li)
  }
  for (const doc of sortDocs(node.docs)) ul.appendChild(buildDocRow(doc))
}

let refreshToken = 0

async function refreshList() {
  const params = new URLSearchParams()
  if (state.search) {
    params.set('search', state.search)
    params.set('fields', state.searchFields.join(','))
  }

  // Several refreshes can be in flight (typing, a filter click, a save);
  // only the newest one gets to draw.
  const token = ++refreshToken
  let docs = sortDocs(await fetch(`/api/documents?${params}`).then((r) => r.json()))
  if (token !== refreshToken) return
  if (state.tags.size) docs = docs.filter((doc) => doc.tags.some((tag) => state.tags.has(tag)))

  fileCountEl.textContent = docs.length
  listedDocs = docs
  const scrollTop = filesScrollEl.scrollTop
  docListEl.innerHTML = ''
  if (!docs.length) renderEmptyList()
  else renderTreeNode(buildDocTree(docs), docListEl, Boolean(state.search) || state.tags.size > 0)
  filesScrollEl.scrollTop = scrollTop
  updateSelectionBar()
  renderRecent()
}

/**
 * One document row, shared by the folder tree and the Recent list. In the
 * tree the folder is already shown by where the row sits, so the row is just
 * the name; Recent adds the folder and when it was last opened.
 */
function buildDocRow(doc, { recentAt } = {}) {
  const openPane = panes.find((p) => p.docId === doc.id)
  const isOpen = Boolean(openPane)
  const isSelected = selectedDocIds.has(doc.id)
  const li = document.createElement('li')
  li.className = 'doc-item' + (isOpen ? ' active' : '') + (isSelected ? ' selected' : '')
  li.dataset.id = doc.id
  li.draggable = true
  li.title = recentAt ? `${doc.folder ? `${doc.folder}/` : ''}${doc.name}\n${t('files.dragHint')}` : t('files.dragHint')
  const details = showDetails
    ? `<div class="doc-badges">
        ${recentAt && doc.folder ? `<span class="doc-folder-badge">${ICONS.folder}${escapeHtml(doc.folder)}</span>` : ''}
        ${doc.tags.map((tag) => `<span class="doc-tag-badge">#${escapeHtml(tag)}</span>`).join('')}
      </div>
      <div class="doc-timestamps">
        <span title="${escapeHtml(formatDate(doc.created_at))}">＋ ${formatDate(doc.created_at)}</span>
        <span title="${escapeHtml(formatDate(doc.updated_at))}">✎ ${formatDate(doc.updated_at)}</span>
      </div>`
    : recentAt
      ? `<div class="doc-sub">
          ${doc.folder ? `<span class="doc-sub-folder">${escapeHtml(doc.folder)}</span><span>·</span>` : ''}
          <span title="${escapeHtml(formatDate(recentAt))}">${relativeTime(recentAt)}</span>
        </div>`
      : ''
  li.innerHTML = `
    <input type="checkbox" class="doc-select-checkbox${selectMode ? '' : ' hidden'}" ${isSelected ? 'checked' : ''} />
    <span class="doc-icon${selectMode ? ' hidden' : ''}">${ICONS.file}</span>
    <div class="doc-main">
      <div class="doc-name">${escapeHtml(doc.name)}</div>
      ${details}
    </div>
    <div class="doc-actions">
      <button type="button" class="icon-btn open-toggle-btn" title="${isOpen ? t('doc.closeOpen') : t('doc.openRight')}">${isOpen ? ICONS.close : ICONS.plus}</button>
      <button type="button" class="icon-btn preview-btn" title="${t('doc.preview')}">${ICONS.eye}</button>
      <button type="button" class="icon-btn export-btn" title="${t('doc.export')}">${ICONS.download}</button>
      <button type="button" class="icon-btn danger delete-btn" title="${t('doc.delete')}">${ICONS.trash}</button>
    </div>
  `
  li.addEventListener('dragstart', (event) => {
    closePopup()
    event.dataTransfer.setData(DOC_MIME, doc.id)
    event.dataTransfer.setData('text/plain', doc.name)
    event.dataTransfer.effectAllowed = 'copyMove'
    li.classList.add('dragging')
  })
  li.addEventListener('dragend', () => li.classList.remove('dragging'))
  const checkbox = li.querySelector('.doc-select-checkbox')
  checkbox.addEventListener('click', (e) => {
    e.stopPropagation()
    toggleSelected(doc.id, li, doc.name)
  })
  li.addEventListener('click', (e) => {
    e.stopPropagation()
    if (e.ctrlKey || e.metaKey || selectMode) {
      toggleSelected(doc.id, li, doc.name)
      return
    }
    if (selectedDocIds.size > 0) {
      clearSelection()
    }
    if (activePopup?.anchor === li) closePopup()
    else showOpenMenu(li, doc.id, e)
  })
  // Double-click: straight into the first empty editor, or a new one.
  li.addEventListener('dblclick', async (e) => {
    if (e.target.closest('.doc-actions') || selectMode) return
    closePopup()
    const target = panes.find((p) => !p.docId && !p.dirty) ?? createPane()
    await openDocInPane(target, doc.id)
  })
  li.querySelector('.open-toggle-btn').addEventListener('click', async (e) => {
    e.stopPropagation()
    if (openPane) {
      await closePane(openPane)
    } else {
      const pane = createPane()
      await openDocInPane(pane, doc.id)
    }
  })
  li.querySelector('.preview-btn').addEventListener('click', (e) => {
    e.stopPropagation()
    openPreview(doc)
  })
  li.querySelector('.export-btn').addEventListener('click', async (e) => {
    e.stopPropagation()
    // The stored copy, not whatever an editor happens to be showing: the
    // list row is about the document as saved.
    try {
      const res = await fetch(`/api/documents/${doc.id}`)
      if (!res.ok) throw new Error(res.status)
      const full = await res.json()
      const result = await exportTextToFile(full.name, full.content)
      if (!result.cancelled) showToast(t('status.exported'), 'download')
    } catch (err) {
      alert(t('export.failed', { error: err.message }))
    }
  })
  li.querySelector('.delete-btn').addEventListener('click', (e) => {
    e.stopPropagation()
    deleteDocFromList(doc)
  })
  return li
}

async function deleteDocFromList(doc) {
  if (!confirm(t('doc.confirmDeleteNamed', { name: doc.name }))) return
  await fetch(`/api/documents/${doc.id}`, { method: 'DELETE' })
  for (const group of groups) {
    for (const pane of group.panes) {
      if (pane.docId === doc.id) clearPaneDoc(pane, t('status.deleted'))
    }
  }
  selectedDocIds.delete(doc.id)
  updateSelectionBar()
  await refreshFilters()
  await refreshList()
}

// --- Preview / edit modal ---

function ensurePreviewEditor() {
  if (!previewEditor) {
    previewEditor = createJSONEditor({
      target: $('preview-editor'),
      props: { content: { text: '' }, mode: 'text' },
    })
  }
  // The dialog has no zoom control of its own, but reading a document there in
  // a different size than the panes use would be jarring.
  applyEditorFontSize($('preview-editor'), lastFontSize)
  return previewEditor
}

async function openPreview(doc) {
  const res = await fetch(`/api/documents/${doc.id}`)
  if (!res.ok) return
  const full = await res.json()

  previewDocId = full.id
  previewNameInput.value = full.name
  previewFolderInput.value = full.folder
  previewTagsInput.value = full.tags.join(', ')
  previewStatusEl.textContent = ''
  ensurePreviewEditor().update({ text: full.content })
  resetPreviewPosition()
  previewModalEl.classList.remove('hidden')
}

function closePreview() {
  previewModalEl.classList.add('hidden')
  previewDocId = null
}

async function savePreview() {
  if (!previewDocId) return
  const name = previewNameInput.value.trim()
  if (!name) {
    previewStatusEl.textContent = t('status.nameRequired')
    return
  }
  const folder = previewFolderInput.value.trim()
  const tags = previewTagsInput.value
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
  const content = previewEditor.get()
  const contentText = content.json !== undefined ? JSON.stringify(content.json, null, 2) : content.text

  const res = await fetch(`/api/documents/${previewDocId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, folder, tags, content: contentText }),
  })

  if (!res.ok) {
    previewStatusEl.textContent = t('status.saveError')
    return
  }

  previewStatusEl.textContent = t('status.saved')
  await refreshFilters()
  await refreshList()
}

attachAutocomplete(previewFolderInput, () => knownFolders, { icon: 'folder' })
attachAutocomplete(previewTagsInput, () => knownTags, { multi: true, icon: 'tag' })

previewSaveBtn.addEventListener('click', savePreview)
previewCloseBtn.addEventListener('click', closePreview)
// --- Dragging the preview dialog by its header ---

const previewDialogEl = previewModalEl.querySelector('.modal')
const previewHeaderEl = previewModalEl.querySelector('.modal-header')
let previewOffsetX = 0
let previewOffsetY = 0
let previewDrag = null

function resetPreviewPosition() {
  previewOffsetX = 0
  previewOffsetY = 0
  previewDialogEl.style.transform = ''
}

// Translating keeps the dialog's flex centring intact, so reopening it after
// a drag lands back in the middle with a single style reset.
previewHeaderEl.addEventListener('mousedown', (e) => {
  if (e.target.closest('button')) return
  e.preventDefault()
  const rect = previewDialogEl.getBoundingClientRect()
  previewDrag = {
    grabX: e.clientX - previewOffsetX,
    grabY: e.clientY - previewOffsetY,
    left: rect.left - previewOffsetX,
    top: rect.top - previewOffsetY,
    width: rect.width,
  }
})

document.addEventListener('mousemove', (e) => {
  if (!previewDrag) return
  const { grabX, grabY, left, top, width } = previewDrag
  // Keep a strip of the dialog on screen so it can always be grabbed again.
  const margin = 120
  const x = Math.min(Math.max(e.clientX - grabX, margin - left - width), window.innerWidth - margin - left)
  const y = Math.min(Math.max(e.clientY - grabY, -top), window.innerHeight - 40 - top)
  previewOffsetX = x
  previewOffsetY = y
  previewDialogEl.style.transform = `translate(${x}px, ${y}px)`
})

document.addEventListener('mouseup', () => {
  previewDrag = null
})

// Only a click that both started and ended on the backdrop closes the
// preview. Without the mousedown check, dragging to select text inside the
// editor and releasing outside the dialog counts as a backdrop click — which
// is easy to do by accident once a document is long enough to scroll.
let previewPressStartedOnBackdrop = false
previewModalEl.addEventListener('mousedown', (e) => {
  previewPressStartedOnBackdrop = e.target === previewModalEl
})
previewModalEl.addEventListener('click', (e) => {
  if (e.target === previewModalEl && previewPressStartedOnBackdrop) closePreview()
})

addPaneBtn.addEventListener('click', () => createPane())

// --- Search ---

advancedSearchBtn.addEventListener('click', () => {
  const open = advancedSearchEl.classList.toggle('hidden') === false
  advancedSearchBtn.classList.toggle('active', open)
})

function updateSearchFields() {
  state.searchFields = [
    searchFieldNameCheckbox.checked && 'name',
    searchFieldFolderCheckbox.checked && 'folder',
    searchFieldTagCheckbox.checked && 'tag',
  ].filter(Boolean)
  localStorage.setItem('searchFields', JSON.stringify(state.searchFields))
  refreshList()
}
searchFieldNameCheckbox.addEventListener('change', updateSearchFields)
searchFieldFolderCheckbox.addEventListener('change', updateSearchFields)
searchFieldTagCheckbox.addEventListener('change', updateSearchFields)

const savedSearchFields = readJsonSetting('searchFields', null)
if (savedSearchFields) {
  state.searchFields = savedSearchFields
  searchFieldNameCheckbox.checked = savedSearchFields.includes('name')
  searchFieldFolderCheckbox.checked = savedSearchFields.includes('folder')
  searchFieldTagCheckbox.checked = savedSearchFields.includes('tag')
}

let searchTimeout
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    state.search = searchInput.value.trim()
    refreshList()
  }, 200)
})

// --- Keyboard shortcuts ---

document.addEventListener('keydown', (event) => {
  const mod = event.ctrlKey || event.metaKey
  if (!mod || event.altKey) return
  const key = event.key.toLowerCase()
  if (key === 's') {
    event.preventDefault()
    if (!previewModalEl.classList.contains('hidden')) {
      savePreview()
      return
    }
    const pane = panes.includes(lastFocusedPane) ? lastFocusedPane : panes[0]
    if (pane) savePane(pane)
  } else if (key === 'b') {
    event.preventDefault()
    setSidebarCollapsed(!appEl.classList.contains('sidebar-collapsed'))
  } else if (key === 'k' || (key === 'f' && event.shiftKey)) {
    event.preventDefault()
    setSidebarCollapsed(false)
    setSideTab('files')
    searchInput.focus()
    searchInput.select()
  }
})

// --- Start-up ---

hydrateIcons(document)
document.documentElement.lang = lang
langLabel.textContent = lang === 'tr' ? 'Türkçe' : 'English'
applyI18n(document)
applyTheme()

createGroup()
createPane()
createPane()
refreshFilters()
refreshList()

const openIds = new URLSearchParams(location.search).getAll('open')
if (openIds.length) {
  while (panes.length < openIds.length) {
    createPane()
  }
  openIds.forEach((id, index) => {
    openDocInPane(panes[index], id)
  })
}
