const storageKey = "donggyun112.knowledge-base.radar-reading.v1"
const radarSlug = "기술-레이더/index"
const batchSize = 9
let filterUnread = false
let visibleLimit = batchSize

function readStatuses(): Record<string, boolean> {
  const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "{}")
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, boolean>)
    : {}
}

function usableStorage() {
  try {
    const probe = storageKey + ".probe"
    localStorage.setItem(probe, "1")
    localStorage.removeItem(probe)
    return true
  } catch {
    return false
  }
}

function statusFor(key: string, fallback: boolean) {
  try {
    const current = readStatuses()
    return typeof current[key] === "boolean" ? current[key] : fallback
  } catch {
    return fallback
  }
}

function readingId(url: URL) {
  const path = decodeURIComponent(url.pathname)
  const base = document.body.dataset.basepath ?? ""
  return path
    .slice(base.length)
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.html$/i, "")
    .normalize("NFC")
    .toLowerCase()
}

function create<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, label?: string) {
  const el = document.createElement(tag)
  el.className = className
  if (label) el.textContent = label
  return el
}

function toggle(
  key: string,
  title: string,
  fallback: boolean,
  enabled: boolean,
  update: () => void,
) {
  const button = create("button", "radar-reading-toggle")
  button.type = "button"
  button.disabled = !enabled
  const paint = () => {
    const read = statusFor(key, fallback)
    button.textContent = read ? "안 읽음으로" : "읽음 표시"
    button.setAttribute("aria-label", `${title}: ${button.textContent}`)
    button.dataset.read = String(read)
  }
  paint()
  button.addEventListener("click", () => {
    try {
      const current = readStatuses()
      current[key] = !statusFor(key, fallback)
      localStorage.setItem(storageKey, JSON.stringify(current))
      paint()
      update()
    } catch {
      button.textContent = "저장할 수 없음"
      button.setAttribute("aria-label", `${title}: 읽음 상태를 저장할 수 없음`)
      button.disabled = true
    }
  })
  return { button, paint }
}

function recentTable() {
  const heading = document.getElementById("최근-수집")
  let next = heading?.nextElementSibling
  while (next && !/^H[1-6]$/.test(next.tagName)) {
    const table = next instanceof HTMLTableElement ? next : next.querySelector("table")
    if (table && next instanceof HTMLElement) return { table, wrapper: next }
    next = next.nextElementSibling
  }
}

function renderList() {
  const source = recentTable()
  if (!source || document.querySelector(".radar-reading-list")) return
  const { table, wrapper } = source
  const rows = Array.from(table.tBodies[0]?.rows ?? [])
  if (!rows.length) return
  const panel = create("section", "radar-reading-list")
  panel.setAttribute("aria-label", "최근 수집 자료")
  const toolbar = create("div", "radar-reading-toolbar")
  const filter = create("button", "radar-reading-toggle", "안 읽은 글만")
  filter.type = "button"
  const count = create("span", "radar-reading-count")
  count.setAttribute("role", "status")
  const enabled = usableStorage()
  const hint = create(
    "p",
    "radar-reading-hint",
    enabled
      ? "읽음은 이 브라우저에만 저장돼요."
      : "이 브라우저에서는 읽음 상태를 저장할 수 없어요.",
  )
  const list = create("ul", "radar-reading-cards")
  const more = create("button", "radar-reading-toggle radar-reading-more")
  more.type = "button"
  const empty = create("p", "radar-reading-hint", "안 읽은 글이 없어요.")
  toolbar.append(filter, count)
  panel.append(toolbar, hint, list, empty, more)

  const entries = rows.flatMap((row) => {
    const [date, subject, summary] = Array.from(row.cells)
    const link = subject?.querySelector<HTMLAnchorElement>("a.internal")
    if (!date || !link || !summary) return []
    const key = readingId(new URL(link.href))
    const item = create("li", "radar-reading-card")
    const title = create("h3", "radar-reading-title")
    const titleLink = link.cloneNode(true) as HTMLAnchorElement
    titleLink.setAttribute("data-no-popover", "true")
    const description = create("p", "radar-reading-summary", summary.textContent?.trim())
    const meta = create("div", "radar-reading-meta")
    const published = create("time", "radar-reading-date", date.textContent?.trim())
    published.dateTime = published.textContent ?? ""
    const status = create("span", "radar-reading-status")
    title.append(titleLink)
    const control = toggle(key, link.textContent ?? "자료", false, enabled, () => {
      update()
      if (item.hidden) filter.focus()
    })
    meta.append(published, status, control.button)
    item.append(title, description, meta)
    list.append(item)
    return [{ key, item, status, control }]
  })
  if (!entries.length) return

  function update() {
    let unread = 0
    let matching = 0
    for (const { key, item, status, control } of entries) {
      const read = statusFor(key, false)
      if (!read) unread++
      const show = !filterUnread || !read
      if (show) matching++
      item.hidden = !show || matching > visibleLimit
      status.textContent = read ? "읽음" : "읽기 전"
      control.paint()
    }
    filter.setAttribute("aria-pressed", String(filterUnread))
    count.textContent = `안 읽음 ${unread} / ${entries.length}개`
    empty.hidden = matching !== 0
    more.hidden = matching <= visibleLimit
    more.textContent = `더 보기 (${Math.min(batchSize, Math.max(0, matching - visibleLimit))}개)`
  }

  filter.addEventListener("click", () => {
    filterUnread = !filterUnread
    visibleLimit = batchSize
    update()
  })
  more.addEventListener("click", () => {
    const firstNew = entries.find(
      ({ item, key }) => item.hidden && (!filterUnread || !statusFor(key, false)),
    )
    visibleLimit += batchSize
    update()
    firstNew?.item.querySelector("a")?.focus()
  })
  panel.addEventListener("radar-storage", update)
  wrapper.before(panel)
  wrapper.hidden = true
  update()
}

function renderDetail() {
  const header = document.querySelector(".page-header")
  if (!header || header.querySelector(".radar-reading-detail")) return
  const key = readingId(new URL(location.href))
  const fallback = document.body.dataset.radarReading === "read"
  const title = document.querySelector(".article-title")?.textContent ?? "이 글"
  const panel = create("div", "radar-reading-detail")
  const status = create("span", "radar-reading-status")
  status.setAttribute("role", "status")
  const enabled = usableStorage()
  const control = toggle(key, title, fallback, enabled, paint)
  function paint() {
    status.textContent = statusFor(key, fallback) ? "읽음" : "읽기 전"
    control.paint()
  }
  const hint = create(
    "span",
    "radar-reading-hint",
    enabled ? "이 브라우저에만 저장" : "읽음 상태 저장 불가",
  )
  panel.append(status, control.button, hint)
  panel.addEventListener("radar-storage", paint)
  header.append(panel)
  paint()
}

function renderRadarReading() {
  if (document.body.dataset.slug === radarSlug) renderList()
  else if (document.body.dataset.radarReading) renderDetail()
}

document.addEventListener("nav", renderRadarReading)
window.addEventListener("storage", (event) => {
  if (event.key !== null && event.key !== storageKey) return
  document
    .querySelector(".radar-reading-list, .radar-reading-detail")
    ?.dispatchEvent(new Event("radar-storage"))
})
renderRadarReading()
